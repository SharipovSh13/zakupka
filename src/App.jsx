// import axios from "axios";
// import { useEffect, useState } from "react";
// import "./App.css";
// import LoadingComponent from "./components/loading";
// import Purchase from "./components/purchase";

// const API = "https://6a461bdaa268c8be2ce739d8.mockapi.io/fruits/zakupok";

// const money = (n) => `${Number(n).toLocaleString("ru-RU")} ₽`;

// function App() {
//   const [orders, setOrders] = useState([]);
//   const [loader, setLoader] = useState(true);

//   // поля формы
//   const [productName, setProductName] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [pricePerUnit, setPricePerUnit] = useState("");

//   const total = Number(quantity || 0) * Number(pricePerUnit || 0);

//   async function getOrders() {
//     try {
//       setLoader(true);
//       const { data } = await axios.get(`${API}?sortBy=createdAt&order=desc`);
//       setOrders(data);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoader(false);
//     }
//   }

//   useEffect(() => {
//     getOrders();
//   }, []);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (!productName.trim() || !quantity || !pricePerUnit) return;

//     const newOrder = {
//       productName: productName.trim(),
//       quantity: Number(quantity),
//       pricePerUnit: Number(pricePerUnit),
//       total,
//     };

//     try {
//       const { data } = await axios.post(API, newOrder);
//       setOrders((prev) => [data, ...prev]);
//       // очищаем форму
//       setProductName("");
//       setQuantity("");
//       setPricePerUnit("");
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   async function deleteOrder(id) {
//     try {
//       await axios.delete(`${API}/${id}`);
//       setOrders((prev) => prev.filter((o) => o.id !== id));
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   if (loader) return <LoadingComponent />;

//   return (
//     <>
//       <header className="bg-white/80 p-4">
//         <div className="h-fit items-center flex flex-col justify-between sm:flex-row">
//           <img
//             src="photo_2026-12-15_20-12-10.png"
//             alt="лого"
//             className="w-18 rounded-2xl"
//           />
//           <h1 className="text-green-500 font-bold text-2xl">Заказ</h1>
//         </div>
//       </header>
//       <Purchase />

//       <main className="p-4 max-w-3xl m-auto space-y-8">
//         {/* Форма заказа */}
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm space-y-3"
//         >
//           <h2 className="font-bold">Новый заказ</h2>

//           <input
//             type="text"
//             placeholder="Название товара"
//             value={productName}
//             onChange={(e) => setProductName(e.target.value)}
//             className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
//           />

//           <div className="flex gap-3">
//             <input
//               type="number"
//               placeholder="Количество (кг)"
//               value={quantity}
//               onChange={(e) => setQuantity(e.target.value)}
//               className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
//             />
//             <input
//               type="number"
//               placeholder="Цена за кг"
//               value={pricePerUnit}
//               onChange={(e) => setPricePerUnit(e.target.value)}
//               className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
//             />
//           </div>

//           <div className="flex justify-between items-center pt-2 border-t border-gray-100">
//             <span className="text-sm text-gray-500">Сумма заказа</span>
//             <span className="font-bold">{money(total)}</span>
//           </div>

//           <button
//             type="submit"
//             className="w-full py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
//           >
//             Добавить заказ
//           </button>
//         </form>

//         {/* Список заказов */}
//         <section>
//           <h2 className="font-bold mb-3">Заказы ({orders.length})</h2>

//           {orders.length === 0 ? (
//             <p className="text-center text-gray-500 py-6">Заказов пока нет</p>
//           ) : (
//             <div className="grid gap-3 sm:grid-cols-2">
//               {orders.map((o) => (
//                 <div
//                   key={o.id}
//                   className="relative bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
//                 >
//                   <button
//                     onClick={() => deleteOrder(o.id)}
//                     className="absolute top-3 right-3 text-gray-300 hover:text-red-600"
//                   >
//                     🗑
//                   </button>

//                   <p className="font-bold text-green-700 text-lg pr-6">
//                     {o.productName}
//                   </p>

//                   <div className="mt-3 space-y-1 text-sm text-gray-600">
//                     <p>
//                       Количество:{" "}
//                       <span className="font-semibold text-gray-900">
//                         {o.quantity} кг
//                       </span>
//                     </p>
//                     <p>
//                       Цена за кг:{" "}
//                       <span className="font-semibold text-gray-900">
//                         {money(o.pricePerUnit)}
//                       </span>
//                     </p>
//                   </div>

//                   <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
//                     <span className="text-sm text-gray-500">Сумма</span>
//                     <span className="font-bold">{money(o.total)}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>
//       </main>
//     </>
//   );
// }

// export default App;

import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";
import LoadingComponent from "./components/loading";

const API = "https://6a461bdaa268c8be2ce739d8.mockapi.io/fruits/zakupok";

const money = (n) => `${Number(n).toLocaleString("ru-RU")} ₽`;

function App() {
  const [orders, setOrders] = useState([]);
  const [loader, setLoader] = useState(true);

  // новое название заказа
  const [title, setTitle] = useState("");

  async function getOrders() {
    try {
      setLoader(true);
      const { data } = await axios.get(`${API}`);
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoader(false);
    }
  }

  useEffect(() => {
    getOrders();
  }, []);

  // создать пустую карточку заказа
  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const { data } = await axios.post(API, {
        productName: title.trim(),
        quantity: null,
        pricePerUnit: null,
        total: null,
        purchased: false,
      });
      setOrders((prev) => [data, ...prev]);
      setTitle("");
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteOrder(id) {
    try {
      await axios.delete(`${API}/${id}`);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (error) {
      console.error(error);
    }
  }

  if (loader) return <LoadingComponent />;

  const active = orders.filter((o) => !o.purchased);
  const bought = orders.filter((o) => o.purchased);
  const totalSum = bought.reduce((acc, o) => acc + Number(o.total || 0), 0);

  return (
    <>
      <header className="bg-white/80 p-4">
        <div className="h-fit items-center flex flex-col justify-between sm:flex-row">
          <img
            src="/public/photo_2026-12-15_20-12-10.png"
            alt="лого"
            className="w-18 rounded-2xl"
          />
          <h1 className="text-green-500 font-bold text-2xl">Заказ</h1>
        </div>
      </header>

      <main className="p-4 max-w-3xl m-auto space-y-8">
        {/* Добавить новый заказ */}
        <form onSubmit={handleCreate} className="flex gap-2">
          <input
            type="text"
            placeholder="Какой товар закупить?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
          />
          <button
            type="submit"
            className="px-5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 whitespace-nowrap"
          >
            + Заказ
          </button>
        </form>

        {/* Активные заказы — карточки с вводом */}
        <section>
          <h2 className="font-bold mb-3">Нужно купить ({active.length})</h2>

          {active.length === 0 ? (
            <p className="text-center text-gray-500 py-6">Всё закуплено ✅</p>
          ) : (
            <div className="space-y-3">
              {active.map((o) => (
                <OrderCard
                  key={o.id}
                  order={o}
                  onSaved={(data) =>
                    setOrders((prev) =>
                      prev.map((x) => (x.id === data.id ? data : x)),
                    )
                  }
                  onDelete={deleteOrder}
                />
              ))}
            </div>
          )}
        </section>

        {/* Купленные — ушли вниз, цвет другой */}
        {bought.length > 0 && (
          <section>
            <h2 className="font-bold mb-3 text-amber-700">
              Куплено ({bought.length})
            </h2>
            <div className="space-y-3">
              {bought.map((o) => (
                <div
                  key={o.id}
                  className="relative bg-amber-50 border border-amber-200 rounded-xl p-4 flex justify-between items-center"
                >
                  <button
                    onClick={() => deleteOrder(o.id)}
                    className="absolute top-3 right-3 text-gray-300 hover:text-red-600"
                  >
                    🗑
                  </button>
                  <div>
                    <p className="font-bold text-amber-800 pr-6">
                      {o.productName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {o.quantity} кг × {money(o.pricePerUnit)}
                    </p>
                  </div>
                  <span className="font-bold">{money(o.total)}</span>
                </div>
              ))}
            </div>

            {/* Общая сумма — когда все куплены */}
            {active.length === 0 && (
              <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4 flex justify-between items-center">
                <span className="font-bold text-green-800">
                  Общая сумма закупок
                </span>
                <span className="font-bold text-xl text-green-800">
                  {money(totalSum)}
                </span>
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}

// Карточка заказа с полями внутри
function OrderCard({ order, onSaved, onDelete }) {
  const [productName, setProductName] = useState(order.productName || "");
  const [quantity, setQuantity] = useState(order.quantity ?? "");
  const [pricePerUnit, setPricePerUnit] = useState(order.pricePerUnit ?? "");
  const [saving, setSaving] = useState(false);

  const total = Number(quantity || 0) * Number(pricePerUnit || 0);

  // async function handleSave() {
  //   if (!productName.trim() || !quantity || !pricePerUnit) return;
  //   setSaving(true);
  //   try {
  //     const { data } = await axios.put(`${API}/${order.id}`, {
  //       ...order,
  //       productName: productName.trim(),
  //       quantity: Number(quantity),
  //       pricePerUnit: Number(pricePerUnit),
  //       total,
  //       purchased: true,
  //     });
  //     onSaved(data);
  //   } catch (error) {
  //     console.error(error);
  //   } finally {
  //     setSaving(false);
  //   }
  // }
  async function handleSave() {
    if (!productName.trim() || !quantity || !pricePerUnit) return;
    setSaving(true);
    try {
      const { data } = await axios.put(
        `${API}/${order.id}`,
        {
          productName: productName.trim(),
          quantity: Number(quantity),
          pricePerUnit: Number(pricePerUnit),
          total,
          purchased: true,
        },
        { headers: { "Content-Type": "application/json" } },
      );
      onSaved(data);
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-gray-500">
          Заказ №{order.id}
        </span>
        <button
          onClick={() => onDelete(order.id)}
          className="text-gray-300 hover:text-red-600"
        >
          🗑
        </button>
      </div>

      <input
        type="text"
        placeholder="Название товара"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-2 mb-2 outline-none focus:border-green-600"
      />

      <div className="flex gap-2 mb-3">
        <input
          type="number"
          placeholder="Кг"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
        />
        <input
          type="number"
          placeholder="Цена за кг"
          value={pricePerUnit}
          onChange={(e) => setPricePerUnit(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
        />
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
        <span className="text-sm text-gray-500">
          Сумма: <span className="font-bold text-gray-900">{money(total)}</span>
        </span>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-4 py-1.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {saving ? "Сохраняю..." : "✓ Сохранить"}
        </button>
      </div>
    </div>
  );
}

export default App;
