import html
import json
import logging
import os
import re
import sqlite3
from contextlib import contextmanager
from datetime import datetime
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from typing import Any
from urllib.parse import parse_qsl, urlencode, urlparse, urlunparse

from telegram import (
    BotCommand,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    KeyboardButton,
    MenuButtonWebApp,
    ReplyKeyboardMarkup,
    Update,
    WebAppInfo,
)
from telegram.constants import ParseMode
from telegram.error import TelegramError
from telegram.ext import (
    Application,
    CallbackQueryHandler,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)

BASE_DIR = Path(__file__).resolve().parent
ENV_PATH = BASE_DIR / ".env"
DB_PATH = BASE_DIR / "orders.db"


def load_env(path: Path) -> None:
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


load_env(ENV_PATH)

BOT_TOKEN = os.environ.get("BOT_TOKEN", "").strip()
DEFAULT_WEBAPP_URL = "https://nukusguller-eight.vercel.app/"
WEBAPP_URL = os.environ.get("WEBAPP_URL", "").strip() or DEFAULT_WEBAPP_URL
# Older bot deployments may still carry the temporary tunnel URL.
if urlparse(WEBAPP_URL).hostname == "priority-among-admission-photos.trycloudflare.com":
    WEBAPP_URL = DEFAULT_WEBAPP_URL
ADMIN_CHAT_ID_RAW = os.environ.get("ADMIN_CHAT_ID", "").strip()
ADMIN_CHAT_ID: int | None = int(ADMIN_CHAT_ID_RAW) if re.fullmatch(r"-?\d+", ADMIN_CHAT_ID_RAW) else None

logging.basicConfig(
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    level=logging.INFO,
)
logging.getLogger("httpx").setLevel(logging.WARNING)
logger = logging.getLogger("nukus_guller_bot")

# Справочники синхронизированы с app.js для проверки сумм на сервере
PRODUCTS: dict[str, dict[str, Any]] = {
    "garden": {"name": "Букет с розами", "price": 390000},
    "rose": {"name": "Розовые розы", "price": 520000},
    "tulip": {"name": "Белые тюльпаны", "price": 285000},
    "peony": {"name": "Светлые пионы", "price": 680000},
    "scarlet": {"name": "Красные розы", "price": 790000},
    "sunflower": {"name": "Букет с подсолнухами", "price": 340000},
    "pink-tulip": {"name": "Розовые тюльпаны", "price": 310000},
    "box": {"name": "Розы в коробке", "price": 920000},
    "gypsophila": {"name": "Облако гипсофилы", "price": 360000},
    "hydrangea": {"name": "Голубая гортензия", "price": 490000},
    "chrysanthemum": {"name": "Белые хризантемы", "price": 320000},
    "chamomile": {"name": "Садовые ромашки", "price": 260000},
    "lily": {"name": "Белые лилии", "price": 560000},
    "basket": {"name": "Цветочная корзина", "price": 1150000},
}

SIZES: dict[str, dict[str, Any]] = {
    "S": {"label": "Стандарт", "mult": Decimal("1")},
    "M": {"label": "Пышный", "mult": Decimal("1.3")},
    "L": {"label": "Премиум", "mult": Decimal("1.6")},
}

MONO_FLOWERS: dict[str, dict[str, Any]] = {
    "scarlet-rose": {"name": "Красные розы", "stem_price": 35000},
    "pink-rose": {"name": "Розовые розы", "stem_price": 35000},
    "white-tulip": {"name": "Белые тюльпаны", "stem_price": 22000},
    "pink-tulip": {"name": "Розовые тюльпаны", "stem_price": 22000},
    "peony": {"name": "Светлые пионы", "stem_price": 65000},
    "hydrangea": {"name": "Гортензия", "stem_price": 95000},
    "lily": {"name": "Лилия", "stem_price": 55000},
    "chrysanthemum": {"name": "Хризантема", "stem_price": 28000},
    "gypsophila": {"name": "Гипсофила", "stem_price": 32000},
    "chamomile": {"name": "Ромашка", "stem_price": 18000},
    "sunflower": {"name": "Подсолнухи", "stem_price": 30000},
}

MONO_WRAPS: dict[str, dict[str, Any]] = {
    "ribbon": {"name": "Лента", "price": 0},
    "kraft": {"name": "Крафт-бумага", "price": 20000},
    "film": {"name": "Матовая плёнка", "price": 30000},
    "box": {"name": "Шляпная коробка", "price": 75000},
}

ADDONS: dict[str, dict[str, Any]] = {
    "card": {"name": "Фирменная открытка", "price": 0},
    "care": {"name": "Подкормка для стойкости цветов", "price": 0},
    "ribbon": {"name": "Атласная лента и упаковка", "price": 25000},
    "choco": {"name": "Набор конфет к букету", "price": 95000},
}

BRANCHES: dict[str, dict[str, Any]] = {
    "FJ66+62H": {
        "title": "Филиал 1",
        "address": "G'arezsizlik, Нукус, Республика Каракалпакстан",
        "code": "FJ66+62H",
        "lat": 42.4606,
        "lng": 59.6101,
        "map": "https://www.google.com/maps/search/?api=1&query=FJ66%2B62H%2C%20Nukus%2C%20Uzbekistan",
    },
    "FJ64+W4": {
        "title": "Филиал 2",
        "address": "Нукус, Узбекистан",
        "code": "FJ64+W4",
        "lat": 42.4623,
        "lng": 59.6053,
        "map": "https://www.google.com/maps/search/?api=1&query=FJ64%2BW4%2C%20Nukus%2C%20Uzbekistan",
    },
}

STATUS_META: dict[str, tuple[str, str]] = {
    "new": ("🆕 Новая заявка", "Заявка принята и ожидает подтверждения менеджера."),
    "confirmed": ("✅ Подтверждена", "Заявка подтверждена магазином! Мы скоро начнём сборку."),
    "preparing": ("💐 Собирается", "Флорист уже собирает ваш букет."),
    "delivering": ("🚚 В пути", "Курьер выехал с вашим заказом."),
    "done": ("🎉 Выполнена", "Заказ доставлен / выдан. Спасибо, что выбрали Nukus Guller!"),
    "cancelled": ("❌ Отменена", "Заявка отменена. Если это ошибка — напишите нам в чат."),
}


def money(value: int) -> str:
    return f"{value:,}".replace(",", " ") + " сум"


def calc_catalog_unit_price(base_price: int, size_key: str) -> int:
    mult = SIZES.get(size_key, SIZES["S"])["mult"]
    units = (Decimal(base_price) * mult / Decimal(5000)).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    return int(units) * 5000


def build_keyboard_webapp_url(base_url: str) -> str:
    parsed = urlparse(base_url)
    query = dict(parse_qsl(parsed.query))
    query["launch"] = "keyboard"
    return urlunparse(parsed._replace(query=urlencode(query)))


def is_valid_https_url(url: str) -> bool:
    if not url:
        return False
    parsed = urlparse(url)
    return parsed.scheme == "https" and bool(parsed.netloc)


# --- SQLite ---
@contextmanager
def db_connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db() -> None:
    with db_connect() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_code TEXT NOT NULL,
                user_id INTEGER NOT NULL,
                username TEXT,
                full_name TEXT,
                payload_json TEXT,
                summary_html TEXT NOT NULL,
                total INTEGER NOT NULL DEFAULT 0,
                status TEXT NOT NULL DEFAULT 'new',
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS support_links (
                admin_msg_id INTEGER PRIMARY KEY,
                client_chat_id INTEGER NOT NULL
            )
            """
        )


def save_order(
    order_code: str,
    user_id: int,
    username: str,
    full_name: str,
    payload: dict[str, Any],
    summary_html: str,
    total: int,
) -> int:
    now = datetime.now().strftime("%d.%m.%Y %H:%M")
    with db_connect() as conn:
        cur = conn.execute(
            """
            INSERT INTO orders (order_code, user_id, username, full_name, payload_json, summary_html, total, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?)
            """,
            (order_code, user_id, username, full_name, json.dumps(payload, ensure_ascii=False), summary_html, total, now),
        )
        return int(cur.lastrowid)


def get_order(order_id: int) -> sqlite3.Row | None:
    with db_connect() as conn:
        return conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()


def get_user_orders(user_id: int, limit: int = 5) -> list[sqlite3.Row]:
    with db_connect() as conn:
        return conn.execute(
            "SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC LIMIT ?",
            (user_id, limit),
        ).fetchall()


def update_order_status(order_id: int, status: str) -> None:
    with db_connect() as conn:
        conn.execute("UPDATE orders SET status = ? WHERE id = ?", (status, order_id))


def save_support_link(admin_msg_id: int, client_chat_id: int) -> None:
    with db_connect() as conn:
        conn.execute(
            "INSERT OR REPLACE INTO support_links (admin_msg_id, client_chat_id) VALUES (?, ?)",
            (admin_msg_id, client_chat_id),
        )


def find_support_client(admin_msg_id: int) -> int | None:
    with db_connect() as conn:
        row = conn.execute(
            "SELECT client_chat_id FROM support_links WHERE admin_msg_id = ?",
            (admin_msg_id,),
        ).fetchone()
        return int(row["client_chat_id"]) if row else None


# --- Keyboards ---
def main_reply_keyboard() -> ReplyKeyboardMarkup:
    rows: list[list[KeyboardButton | str]] = []
    if is_valid_https_url(WEBAPP_URL):
        rows.append([KeyboardButton("🌸 Открыть витрину", web_app=WebAppInfo(url=build_keyboard_webapp_url(WEBAPP_URL)))])
    rows.append([KeyboardButton("📍 Адреса филиалов"), KeyboardButton("📦 Мои заявки")])
    rows.append([KeyboardButton("📞 Связаться с магазином"), KeyboardButton("ℹ️ О доставке")])
    return ReplyKeyboardMarkup(rows, resize_keyboard=True)


def admin_status_keyboard(order_id: int, current_status: str) -> InlineKeyboardMarkup:
    buttons = []
    choices = [
        ("confirmed", "✅ Подтвердить"),
        ("preparing", "💐 Собираем"),
        ("delivering", "🚚 В пути"),
        ("done", "🎉 Выполнена"),
        ("cancelled", "❌ Отменить"),
    ]
    row: list[InlineKeyboardButton] = []
    for code, label in choices:
        if code == current_status:
            continue
        row.append(InlineKeyboardButton(label, callback_data=f"status:{code}:{order_id}"))
        if len(row) == 2:
            buttons.append(row)
            row = []
    if row:
        buttons.append(row)
    return InlineKeyboardMarkup(buttons)


# --- Handlers ---
async def cmd_start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user = update.effective_user
    name = html.escape(user.first_name) if user and user.first_name else "друг"
    if is_valid_https_url(WEBAPP_URL):
        text = (
            f"Привет, <b>{name}</b>! 🌸\n\n"
            "Добро пожаловать в <b>Nukus Guller</b> — цветочный магазин в Нукусе.\n\n"
            "Нажми <b>«🌸 Открыть витрину»</b> ниже, чтобы выбрать готовый букет или собрать свой монобукет с нужным количеством цветов."
        )
    else:
        text = (
            f"Привет, <b>{name}</b>! 🌸\n\n"
            "Бот <b>Nukus Guller</b> запущен, но в <code>bot/.env</code> пока не задана HTTPS-ссылка <code>WEBAPP_URL</code> для кнопки витрины.\n\n"
            "• Узнать свой ID для <code>ADMIN_CHAT_ID</code>: /myid\n"
            "• Посмотреть филиалы: /branches"
        )
    await update.effective_message.reply_text(
        text,
        parse_mode=ParseMode.HTML,
        reply_markup=main_reply_keyboard(),
    )


async def cmd_myid(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    chat = update.effective_chat
    user = update.effective_user
    await update.effective_message.reply_text(
        f"ID этого чата: <code>{chat.id}</code>\nВаш user ID: <code>{user.id if user else chat.id}</code>\n\n"
        "Добавь этот ID в <code>ADMIN_CHAT_ID</code> в файле <code>bot/.env</code>, чтобы получать сюда новые заказы.",
        parse_mode=ParseMode.HTML,
    )


async def cmd_branches(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    for branch in BRANCHES.values():
        kb = InlineKeyboardMarkup([[InlineKeyboardButton("📍 Открыть в Google Картах", url=branch["map"])]])
        await update.effective_message.reply_text(
            f"<b>{html.escape(branch['title'])}</b>\n"
            f"{html.escape(branch['address'])}\n"
            f"Код места: <code>{html.escape(branch['code'])}</code>",
            parse_mode=ParseMode.HTML,
            reply_markup=kb,
        )
        await update.effective_message.reply_location(latitude=branch["lat"], longitude=branch["lng"])


async def cmd_orders(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user = update.effective_user
    if not user:
        return
    rows = get_user_orders(user.id, limit=5)
    if not rows:
        await update.effective_message.reply_text("У вас пока нет сохранённых заявок в боте.")
        return
    chunks = []
    for row in rows:
        status_label = STATUS_META.get(row["status"], (row["status"], ""))[0]
        chunks.append(
            f"<b>#{html.escape(row['order_code'])}</b> · {status_label}\n"
            f"<i>{html.escape(row['created_at'])}</i> · {money(row['total'])}"
        )
    await update.effective_message.reply_text(
        "<b>Ваши последние заявки:</b>\n\n" + "\n\n".join(chunks),
        parse_mode=ParseMode.HTML,
    )


async def cmd_help(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.effective_message.reply_text(
        "<b>Как оформить заказ в Nukus Guller:</b>\n\n"
        "1. Нажмите <b>«🌸 Открыть витрину»</b>.\n"
        "2. Выберите букет из каталога или соберите свой монобукет (вид цветка + количество штук).\n"
        "3. Укажите адрес доставки на карте или выберите самовывоз, удобное время и способ оплаты.\n"
        "4. После отправки заявки менеджер подтвердит наличие цветов и стоимость доставки.",
        parse_mode=ParseMode.HTML,
        reply_markup=main_reply_keyboard(),
    )


def format_webapp_order(data: dict[str, Any]) -> tuple[str, str, int, dict[str, float] | None]:
    order_code = str(data.get("orderId") or f"NG-{int(datetime.now().timestamp()) % 100000}")
    raw_items = data.get("items") or []
    item_lines: list[str] = []
    total = 0

    for item in raw_items:
        qty = max(1, min(20, int(item.get("qty") or 1)))
        if item.get("custom"):
            wrap_id = str(item.get("wrapId") or "")
            wrap_name = str(item.get("wrap") or "Лента")
            wrap = MONO_WRAPS.get(wrap_id) or next((w for w in MONO_WRAPS.values() if w["name"] == wrap_name), None)
            composition = item.get("composition")
            if isinstance(composition, list) and composition:
                parts_text: list[str] = []
                unit_price = wrap["price"] if wrap else 0
                total_stems = 0
                valid_mix = True
                for part in composition:
                    fid = str(part.get("id") or "")
                    fqty = max(1, min(101, int(part.get("qty") or 0)))
                    flower = MONO_FLOWERS.get(fid)
                    if not flower:
                        valid_mix = False
                        break
                    total_stems += fqty
                    unit_price += flower["stem_price"] * fqty
                    parts_text.append(f"{flower['name']} × {fqty}")
                if valid_mix and wrap and total_stems >= 1:
                    if len(composition) == 1:
                        only_flower = MONO_FLOWERS[str(composition[0].get("id"))]
                        name = f"Монобукет: {only_flower['name']}"
                        meta = f"{total_stems} шт., {wrap['name']}"
                    else:
                        name = f"Сборный букет ({total_stems} шт.)"
                        meta = f"{', '.join(parts_text)} · {wrap['name']}"
                else:
                    unit_price = int(item.get("unitPrice") or 0)
                    name = str(item.get("name") or "Свой букет")
                    meta = f"{str(item.get('compositionText') or '')} · {wrap_name}".strip(" ·")
            else:
                flower = MONO_FLOWERS.get(str(item.get("flowerId") or ""))
                stems = max(3, min(101, int(item.get("stems") or 15)))
                if flower and wrap:
                    unit_price = flower["stem_price"] * stems + wrap["price"]
                    name = f"Монобукет: {flower['name']}"
                    meta = f"{stems} шт., {wrap['name']}"
                else:
                    unit_price = int(item.get("unitPrice") or 0)
                    name = str(item.get("name") or "Монобукет")
                    meta = f"{stems} шт., {wrap_name}"
        else:
            pid = str(item.get("id") or "")
            size_key = str(item.get("size") or "S")
            product = PRODUCTS.get(pid)
            if product:
                unit_price = calc_catalog_unit_price(product["price"], size_key)
                name = product["name"]
                meta = SIZES.get(size_key, SIZES["S"])["label"]
            else:
                unit_price = int(item.get("unitPrice") or 0)
                name = str(item.get("name") or pid)
                meta = SIZES.get(size_key, SIZES["S"])["label"]

        line_sum = unit_price * qty
        total += line_sum
        item_lines.append(f"• {html.escape(name)} ({html.escape(meta)}) × {qty} — {money(line_sum)}")

    addon_lines: list[str] = []
    for addon in data.get("addons") or []:
        aid = str(addon.get("id") or "")
        info = ADDONS.get(aid)
        if info:
            total += info["price"]
            price_text = money(info["price"]) if info["price"] else "бесплатно"
            addon_lines.append(f"• {html.escape(info['name'])} — {price_text}")

    fulfillment = data.get("fulfillment")
    coords_raw = data.get("coordinates")
    coords: dict[str, float] | None = None
    if isinstance(coords_raw, dict) and isinstance(coords_raw.get("lat"), (int, float)) and isinstance(coords_raw.get("lng"), (int, float)):
        coords = {"lat": float(coords_raw["lat"]), "lng": float(coords_raw["lng"])}

    if fulfillment == "pickup":
        branch = BRANCHES.get(str(data.get("branch") or ""), next(iter(BRANCHES.values())))
        delivery_text = f"Самовывоз · {html.escape(branch['title'])} ({html.escape(branch['code'])})"
    elif data.get("askRecipientAddress"):
        delivery_text = "Доставка · уточнить адрес у получателя по телефону"
    else:
        delivery_text = f"Доставка · {html.escape(str(data.get('address') or 'не указан'))}"

    payment_label = "Наличными" if data.get("payment") == "cash" else "Картой / Click / Payme"
    lines = [
        f"<b>Заявка #{html.escape(order_code)}</b>",
        "",
        *item_lines,
    ]
    if addon_lines:
        lines.extend(["", "<b>Дополнительно:</b>", *addon_lines])

    lines.extend([
        "",
        f"<b>Ориентировочно:</b> {money(total)}",
        f"<b>Получение:</b> {delivery_text}",
    ])
    if coords:
        lines.append(f"<b>Карта:</b> https://www.google.com/maps?q={coords['lat']},{coords['lng']}")
    if data.get("courierComment"):
        lines.append(f"<b>Курьеру:</b> {html.escape(str(data['courierComment']))}")
    if data.get("when"):
        lines.append(f"<b>Когда:</b> {html.escape(str(data['when']))}")
    lines.append(f"<b>Оплата:</b> {payment_label}")
    lines.append(f"<b>Заказчик:</b> {html.escape(str(data.get('name') or ''))}, {html.escape(str(data.get('phone') or ''))}")
    if data.get("recipient"):
        lines.append(
            f"<b>Получатель:</b> {html.escape(str(data['recipient']))}, {html.escape(str(data.get('recipientPhone') or ''))}"
        )
    if data.get("anonymous"):
        lines.append("<b>Анонимно:</b> не называть имя заказчика")
    if data.get("note"):
        lines.append(f"<b>Открытка:</b> {html.escape(str(data['note']))}")
    if data.get("comment"):
        lines.append(f"<b>Комментарий:</b> {html.escape(str(data['comment']))}")

    return order_code, "\n".join(lines), total, coords


async def notify_admin_new_order(
    context: ContextTypes.DEFAULT_TYPE,
    order_id: int,
    summary_html: str,
    user: Any,
    coords: dict[str, float] | None = None,
) -> None:
    if ADMIN_CHAT_ID is None:
        return
    username = f"@{user.username}" if user and user.username else "без username"
    user_link = f'<a href="tg://user?id={user.id}">{html.escape(user.full_name)}</a>' if user else "Клиент"
    status_label = STATUS_META["new"][0]
    admin_text = (
        f"🌸 <b>Новый заказ!</b> ({status_label})\n"
        f"Профиль: {user_link} ({html.escape(username)}, id <code>{user.id if user else '-'}</code>)\n\n"
        f"{summary_html}"
    )
    try:
        await context.bot.send_message(
            chat_id=ADMIN_CHAT_ID,
            text=admin_text,
            parse_mode=ParseMode.HTML,
            reply_markup=admin_status_keyboard(order_id, "new"),
            disable_web_page_preview=True,
        )
        if coords:
            await context.bot.send_location(chat_id=ADMIN_CHAT_ID, latitude=coords["lat"], longitude=coords["lng"])
    except TelegramError as exc:
        logger.warning("Failed to send order to ADMIN_CHAT_ID=%s: %s", ADMIN_CHAT_ID, exc)


async def handle_webapp_data(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    msg = update.effective_message
    user = update.effective_user
    if not msg or not msg.web_app_data or not user:
        return

    try:
        data = json.loads(msg.web_app_data.data)
    except json.JSONDecodeError:
        await msg.reply_text("Не удалось прочитать данные заказа. Попробуй оформить заявку ещё раз.")
        return

    if data.get("type") != "nukus_guller_order":
        return

    order_code, summary_html, total, coords = format_webapp_order(data)
    order_id = save_order(
        order_code=order_code,
        user_id=user.id,
        username=user.username or "",
        full_name=user.full_name or "",
        payload=data,
        summary_html=summary_html,
        total=total,
    )

    await msg.reply_text(
        f"✅ <b>Заявка принята!</b>\n\n{summary_html}\n\n"
        "<i>Менеджер проверит наличие цветов, стоимость доставки и скоро свяжется с вами.</i>",
        parse_mode=ParseMode.HTML,
        disable_web_page_preview=True,
        reply_markup=main_reply_keyboard(),
    )
    await notify_admin_new_order(context, order_id, summary_html, user, coords)


async def handle_status_callback(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    query = update.callback_query
    if not query or not query.data:
        return

    parts = query.data.split(":")
    if len(parts) != 3 or parts[0] != "status":
        await query.answer()
        return

    new_status = parts[1]
    order_id = int(parts[2])
    if new_status not in STATUS_META:
        await query.answer("Неизвестный статус")
        return

    if ADMIN_CHAT_ID is not None and update.effective_chat and update.effective_chat.id != ADMIN_CHAT_ID:
        await query.answer("Недостаточно прав", show_alert=True)
        return

    row = get_order(order_id)
    if not row:
        await query.answer("Заказ не найден", show_alert=True)
        return

    update_order_status(order_id, new_status)
    status_label, client_note = STATUS_META[new_status]
    actor = html.escape(update.effective_user.full_name) if update.effective_user else "Менеджер"
    updated_text = (
        f"🌸 <b>Заказ #{html.escape(row['order_code'])}</b> · {status_label}\n"
        f"Обновил: {actor}\n\n"
        f"{row['summary_html']}"
    )
    try:
        await query.edit_message_text(
            text=updated_text,
            parse_mode=ParseMode.HTML,
            reply_markup=admin_status_keyboard(order_id, new_status),
            disable_web_page_preview=True,
        )
    except TelegramError as exc:
        logger.warning("Failed to edit admin message: %s", exc)

    try:
        await context.bot.send_message(
            chat_id=row["user_id"],
            text=f"<b>Статус заявки #{html.escape(row['order_code'])}:</b> {status_label}\n{html.escape(client_note)}",
            parse_mode=ParseMode.HTML,
        )
    except TelegramError as exc:
        logger.warning("Failed to notify user %s: %s", row["user_id"], exc)

    await query.answer(f"Статус: {status_label}")


async def handle_text_message(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    msg = update.effective_message
    user = update.effective_user
    if not msg or not msg.text or not user:
        return
    text = msg.text.strip()

    # Ответ менеджера на пересланный вопрос клиента
    if ADMIN_CHAT_ID is not None and update.effective_chat and update.effective_chat.id == ADMIN_CHAT_ID and msg.reply_to_message:
        client_id = find_support_client(msg.reply_to_message.message_id)
        if client_id:
            try:
                await context.bot.send_message(
                    chat_id=client_id,
                    text=f"💬 <b>Ответ магазина Nukus Guller:</b>\n\n{html.escape(text)}",
                    parse_mode=ParseMode.HTML,
                )
                await msg.reply_text("✅ Ответ отправлен клиенту.")
            except TelegramError:
                await msg.reply_text("Не удалось отправить сообщение клиенту (возможно, он заблокировал бота).")
        return

    if text == "📍 Адреса филиалов":
        await cmd_branches(update, context)
        return
    if text == "📦 Мои заявки":
        await cmd_orders(update, context)
        return
    if text == "ℹ️ О доставке":
        await cmd_help(update, context)
        return
    if text == "📞 Связаться с магазином":
        await msg.reply_text(
            "Напишите ваш вопрос прямо сюда в чат — мы передадим его менеджеру, и он ответит вам здесь же.",
            reply_markup=main_reply_keyboard(),
        )
        return

    # Если клиент вставил скопированную заявку из браузера или inline-режима
    if text.startswith("NUKUS GULLER · ЗАЯВКА"):
        match = re.search(r"#(NG-\w+)", text)
        order_code = match.group(1) if match else f"NG-{int(datetime.now().timestamp()) % 100000}"
        summary_html = f"<pre>{html.escape(text)}</pre>"
        order_id = save_order(
            order_code=order_code,
            user_id=user.id,
            username=user.username or "",
            full_name=user.full_name or "",
            payload={"raw_text": text},
            summary_html=summary_html,
            total=0,
        )
        await msg.reply_text(
            f"✅ <b>Текстовая заявка #{html.escape(order_code)} принята!</b>\nМенеджер скоро свяжется с вами для подтверждения.",
            parse_mode=ParseMode.HTML,
            reply_markup=main_reply_keyboard(),
        )
        await notify_admin_new_order(context, order_id, summary_html, user)
        return

    # Обычный вопрос клиента — пересылаем менеджеру, если настроен ADMIN_CHAT_ID
    if ADMIN_CHAT_ID is not None:
        user_link = f'<a href="tg://user?id={user.id}">{html.escape(user.full_name)}</a>'
        username = f"@{user.username}" if user.username else "без username"
        try:
            sent = await context.bot.send_message(
                chat_id=ADMIN_CHAT_ID,
                text=(
                    f"💬 <b>Сообщение от клиента</b>\n"
                    f"{user_link} ({html.escape(username)}, id <code>{user.id}</code>)\n"
                    f"<i>Ответьте (Reply) на это сообщение, чтобы написать клиенту:</i>\n\n"
                    f"{html.escape(text)}"
                ),
                parse_mode=ParseMode.HTML,
            )
            save_support_link(sent.message_id, user.id)
            await msg.reply_text("Спасибо! Сообщение передано менеджеру, скоро ответим.")
            return
        except TelegramError as exc:
            logger.warning("Failed to relay support message: %s", exc)

    await msg.reply_text(
        "Чтобы выбрать букет и оформить заказ, нажмите <b>«🌸 Открыть витрину»</b> ниже.",
        parse_mode=ParseMode.HTML,
        reply_markup=main_reply_keyboard(),
    )


async def post_init(application: Application) -> None:
    commands = [
        BotCommand("start", "Главное меню и витрина"),
        BotCommand("orders", "Мои заявки"),
        BotCommand("branches", "Адреса филиалов в Нукусе"),
        BotCommand("help", "Как оформить заказ"),
        BotCommand("myid", "Показать ID чата"),
    ]
    try:
        await application.bot.set_my_commands(commands)
        if is_valid_https_url(WEBAPP_URL):
            await application.bot.set_chat_menu_button(
                menu_button=MenuButtonWebApp(text="Витрина", web_app=WebAppInfo(url=WEBAPP_URL))
            )
    except TelegramError as exc:
        logger.warning("Failed to configure bot commands/menu button: %s", exc)


def main() -> None:
    if not BOT_TOKEN:
        raise SystemExit("Не найден BOT_TOKEN. Укажите его в bot/.env")
    init_db()
    if not is_valid_https_url(WEBAPP_URL):
        logger.warning("WEBAPP_URL не задан или не начинается с https:// — кнопка витрины появится после указания WEBAPP_URL в bot/.env")
    if ADMIN_CHAT_ID is None:
        logger.warning("ADMIN_CHAT_ID не задан — заявки сохраняются в bot/orders.db, но не пересылаются менеджеру. Узнайте ID командой /myid")

    application = Application.builder().token(BOT_TOKEN).post_init(post_init).build()
    application.add_handler(CommandHandler("start", cmd_start))
    application.add_handler(CommandHandler("myid", cmd_myid))
    application.add_handler(CommandHandler("branches", cmd_branches))
    application.add_handler(CommandHandler("orders", cmd_orders))
    application.add_handler(CommandHandler("help", cmd_help))
    application.add_handler(CallbackQueryHandler(handle_status_callback, pattern=r"^status:"))
    application.add_handler(MessageHandler(filters.StatusUpdate.WEB_APP_DATA, handle_webapp_data))
    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_text_message))

    logger.info("Nukus Guller bot started polling...")
    application.run_polling(allowed_updates=Update.ALL_TYPES)


if __name__ == "__main__":
    main()
