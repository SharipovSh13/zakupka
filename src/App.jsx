import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import LoadingComponent from "./components/loading";
import Purchase from "./components/purchase";

const API = "https://6a461bdaa268c8be2ce739d8.mockapi.io/fruits/zakupok";

const money = (value) =>
  `${Number(value || 0).toLocaleString("ru-RU")} ₽`;

const dateTime = (value) =>
  new Date(value).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

// Убираем повторяющиеся записи с одинаковым ID.
function uniqueById(items) {
  const seen = new Set();

  return items.filter((item) => {
    if (item?.id == null) return true;

    const id = String(item.id);
    if (seen.has(id)) return false;

    seen.add(id);
    return true;
  });
}

// Добавляет или обновляет запись, не создавая вторую карточку с тем же ID.
function upsertById(items, updatedItem) {
  if (updatedItem?.id == null) return [updatedItem, ...items];

  const id = String(updatedItem.id);
  const exists = items.some((item) => String(item.id) === id);

  return exists
    ? items.map((item) =>
        String(item.id) === id ? updatedItem : item,
      )
    : [updatedItem, ...items];
}

function dateGroupTitle(value) {
  const date = new Date(value);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const sameDay = (a, b) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  if (sameDay(date, today)) return "Сегодня";
  if (sameDay(date, yesterday)) return "Вчера";

  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Spinner({ small = false }) {
  return (
    <span
      aria-label="Загрузка"
      className={`inline-block animate-spin rounded-full border-2 border-current border-r-transparent ${
        small ? "h-4 w-4" : "h-5 w-5"
      }`}
    />
  );
}

function App() {
  const [orders, setOrders] = useState([]);
  const [loader, setLoader] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [title, setTitle] = useState("");
  const [openId, setOpenId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function getOrders() {
    try {
      setLoader(true);
      setErrorMessage("");

      const { data } = await axios.get(
        `${API}?sortBy=createdAt&order=desc`,
      );

      setOrders(uniqueById(Array.isArray(data) ? data : []));
    } catch (error) {
      console.error("Ошибка загрузки заказов:", error);
      setErrorMessage("Не удалось загрузить заказы. Попробуйте обновить страницу.");
    } finally {
      setLoader(false);
    }
  }

  useEffect(() => {
    getOrders();
  }, []);

  async function handleCreate(event) {
    event.preventDefault();

    const productName = title.trim();
    if (!productName || creating) return;

    try {
      setCreating(true);
      setErrorMessage("");

      const { data } = await axios.post(API, {
        productName,
        quantity: null,
        pricePerUnit: null,
        total: null,
        purchased: false,
      });

      setOrders((prev) => uniqueById(upsertById(prev, data)));
      setTitle("");
    } catch (error) {
      console.error("Ошибка создания заказа:", error);
      setErrorMessage("Не удалось добавить заказ. Попробуйте ещё раз.");
    } finally {
      setCreating(false);
    }
  }

  async function deleteOrder(id) {
    if (deletingId !== null) return;

    try {
      setDeletingId(id);
      setErrorMessage("");

      await axios.delete(`${API}/${id}`);

      setOrders((prev) =>
        prev.filter((order) => String(order.id) !== String(id)),
      );
    } catch (error) {
      console.error("Ошибка удаления заказа:", error);
      setErrorMessage("Не удалось удалить заказ. Попробуйте ещё раз.");
    } finally {
      setDeletingId(null);
    }
  }

  function handleSaved(updatedOrder) {
    setOrders((prev) => uniqueById(upsertById(prev, updatedOrder)));
    setOpenId(null);
  }

  const active = useMemo(
    () => orders.filter((order) => !order.purchased),
    [orders],
  );

  const bought = useMemo(
    () => orders.filter((order) => order.purchased),
    [orders],
  );

  const totalSum = useMemo(
    () =>
      bought.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0,
      ),
    [bought],
  );

  const openOrder = orders.find(
    (order) => String(order.id) === String(openId),
  );

  const grouped = useMemo(() => {
    const groups = {};

    bought.forEach((order) => {
      const key = dateGroupTitle(
        order.purchasedAt || order.createdAt,
      );
      if (!groups[key]) groups[key] = [];
      groups[key].push(order);
    });

    return groups;
  }, [bought]);

  const groupKeys = useMemo(() => {
    return Object.keys(grouped).sort((a, b) => {
      if (a === "Сегодня") return -1;
      if (b === "Сегодня") return 1;
      if (a === "Вчера") return -1;
      if (b === "Вчера") return 1;

      return (
        new Date(grouped[b][0].purchasedAt || grouped[b][0].createdAt) -
        new Date(grouped[a][0].purchasedAt || grouped[a][0].createdAt)
      );
    });
  }, [grouped]);

  if (loader) return <LoadingComponent />;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/photo_2026-12-15_20-12-10.png"
              alt="Логотип"
              className="h-12 w-12 rounded-2xl object-cover"
            />
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                Закупки
              </h1>
              <p className="text-xs text-slate-500">
                Учёт товаров и расходов
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-green-50 px-3 py-2 text-right">
            <p className="text-[11px] font-medium text-green-700">
              Всего заказов
            </p>
            <p className="text-lg font-extrabold leading-tight text-green-800">
              {orders.length}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-7 px-4 py-6 sm:py-8">
        {errorMessage && (
          <div
            role="alert"
            className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <span>{errorMessage}</span>
            <button
              type="button"
              onClick={() => setErrorMessage("")}
              className="font-bold text-red-500 hover:text-red-700"
              aria-label="Закрыть сообщение"
            >
              ✕
            </button>
          </div>
        )}

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-3">
            <h2 className="font-bold text-slate-900">Новый заказ</h2>
            <p className="mt-1 text-sm text-slate-500">
              Добавьте товар, который нужно закупить.
            </p>
          </div>

          <form onSubmit={handleCreate} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              placeholder="Например: Огурцы"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              disabled={creating}
              maxLength={100}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={creating || !title.trim()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {creating ? (
                <>
                  <Spinner small />
                  Добавляем...
                </>
              ) : (
                "+ Добавить заказ"
              )}
            </button>
          </form>
        </section>

        <Purchase />

        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Нужно купить
              </h2>
              <p className="text-sm text-slate-500">
                Нажмите на товар, чтобы заполнить закупку.
              </p>
            </div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-800">
              {active.length}
            </span>
          </div>

          {active.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-green-200 bg-green-50/70 px-4 py-9 text-center">
              <div className="mb-2 text-3xl">🎉</div>
              <p className="font-bold text-green-800">Все товары закуплены</p>
              <p className="mt-1 text-sm text-green-700/80">
                Новые заказы появятся здесь.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {active.map((order) => (
                <button
                  type="button"
                  key={order.id}
                  onClick={() => setOpenId(order.id)}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-green-100"
                >
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-xl">
                      🥬
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                      Ожидает закупки
                    </span>
                  </div>

                  <p className="break-words pr-2 font-bold text-slate-900 transition group-hover:text-green-700">
                    {order.productName}
                  </p>
                  <p className="mt-2 text-xs font-medium text-green-700">
                    Заполнить данные <span aria-hidden="true">→</span>
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>

        {bought.length > 0 && (
          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  История закупок
                </h2>
                <p className="text-sm text-slate-500">
                  Уже купленные товары по датам.
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">
                {bought.length}
              </span>
            </div>

            <div className="space-y-6">
              {groupKeys.map((key) => {
                const dayOrders = grouped[key];
                const daySum = dayOrders.reduce(
                  (sum, order) => sum + Number(order.total || 0),
                  0,
                );

                return (
                  <div key={key}>
                    <div className="mb-3 flex items-center justify-between px-1">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        {key}
                      </h3>
                      <span className="text-sm font-bold text-slate-700">
                        {money(daySum)}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {dayOrders.map((order) => (
                        <article
                          key={order.id}
                          className="relative flex items-center justify-between gap-3 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm"
                        >
                          <div className="min-w-0">
                            <div className="mb-1 flex flex-wrap items-center gap-2">
                              <p className="break-words font-bold text-slate-900">
                                {order.productName}
                              </p>
                              <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700">
                                Куплено
                              </span>
                            </div>

                            <p className="text-sm text-slate-600">
                              {order.quantity} кг × {money(order.pricePerUnit)}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {dateTime(order.purchasedAt || order.createdAt)}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-col items-end gap-3">
                            <p className="font-extrabold text-slate-900">
                              {money(order.total)}
                            </p>
                            <button
                              type="button"
                              onClick={() => deleteOrder(order.id)}
                              disabled={deletingId !== null}
                              aria-label={`Удалить ${order.productName}`}
                              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {String(deletingId) === String(order.id) ? (
                                <>
                                  <Spinner small />
                                  Удаление
                                </>
                              ) : (
                                "🗑 Удалить"
                              )}
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {active.length === 0 && (
              <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-green-200 bg-green-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-bold text-green-900">
                    Общая сумма закупок
                  </p>
                  <p className="text-xs text-green-700">
                    Сумма всех купленных товаров.
                  </p>
                </div>
                <p className="text-2xl font-extrabold text-green-800">
                  {money(totalSum)}
                </p>
              </div>
            )}
          </section>
        )}
      </main>

      {openOrder && (
        <OrderDialog
          key={openOrder.id}
          order={openOrder}
          onSaved={handleSaved}
          onClose={() => setOpenId(null)}
        />
      )}
    </div>
  );
}

function OrderDialog({ order, onSaved, onClose }) {
  const [quantity, setQuantity] = useState(order.quantity ?? "");
  const [pricePerUnit, setPricePerUnit] = useState(
    order.pricePerUnit ?? "",
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const total = Number(quantity || 0) * Number(pricePerUnit || 0);
  const canSave =
    String(quantity).trim() !== "" &&
    String(pricePerUnit).trim() !== "" &&
    Number(quantity) > 0 &&
    Number(pricePerUnit) >= 0;

  async function handleSave() {
    // Защита от повторного нажатия, пока запрос не завершился.
    if (saving || !canSave) return;

    try {
      setSaving(true);
      setError("");

      const { data } = await axios.put(
        `${API}/${order.id}`,
        {
          productName: order.productName,
          quantity: Number(quantity),
          pricePerUnit: Number(pricePerUnit),
          total,
          purchased: true,
          purchasedAt: new Date().toISOString(),
        },
        {
          headers: { "Content-Type": "application/json" },
        },
      );

      // Закрываем окно и обновляем список только после ответа API.
      onSaved(data);
    } catch (error) {
      console.error("Ошибка сохранения закупки:", error);
      setError("Не удалось сохранить данные. Проверьте интернет и попробуйте ещё раз.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-dialog-title"
        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-green-600">
              Оформление закупки
            </p>
            <h3
              id="order-dialog-title"
              className="mt-1 text-lg font-extrabold text-slate-900"
            >
              {order.productName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Закрыть"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Название товара
            </label>
            <input
              type="text"
              value={order.productName}
              readOnly
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Количество, кг
              </label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Например, 10"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                disabled={saving}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-4 focus:ring-green-100 disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Цена за кг, ₽
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Например, 120"
                value={pricePerUnit}
                onChange={(event) => setPricePerUnit(event.target.value)}
                disabled={saving}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-4 focus:ring-green-100 disabled:bg-slate-50"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-green-50 p-4">
            <p className="text-sm font-medium text-green-700">
              Итоговая сумма
            </p>
            <p className="mt-1 text-2xl font-extrabold text-green-800">
              {money(total)}
            </p>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Отмена
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !canSave}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Spinner small />
                  Сохраняю...
                </>
              ) : (
                "✓ Сохранить"
              )}
            </button>
          </div>

          {saving && (
            <p className="text-center text-xs text-slate-400">
              Пожалуйста, подождите. Не закрывайте окно.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
