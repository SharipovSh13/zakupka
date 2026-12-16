// // import axios from "axios";
// // import { useEffect, useState } from "react";
// // import "./App.css";
// // import LoadingComponent from "./components/loading";
// // import Purchase from "./components/purchase";
// // const API = "https://6a461bdaa268c8be2ce739d8.mockapi.io/fruits/zakupok";

// // const money = (n) => `${Number(n).toLocaleString("ru-RU")} ₽`;

// // function App() {
// //   const [orders, setOrders] = useState([]);
// //   const [loader, setLoader] = useState(true);

// //   // новое название заказа
// //   const [title, setTitle] = useState("");

// //   async function getOrders() {
// //     try {
// //       setLoader(true);
// //       const { data } = await axios.get(`${API}`);
// //       setOrders(data);
// //     } catch (error) {
// //       console.error(error);
// //     } finally {
// //       setLoader(false);
// //     }
// //   }

// //   useEffect(() => {
// //     getOrders();
// //   }, []);

// //   // создать пустую карточку заказа
// //   async function handleCreate(e) {
// //     e.preventDefault();
// //     if (!title.trim()) return;

// //     try {
// //       const { data } = await axios.post(API, {
// //         productName: title.trim(),
// //         quantity: null,
// //         pricePerUnit: null,
// //         total: null,
// //         purchased: false,
// //       });
// //       setOrders((prev) => [data, ...prev]);
// //       setTitle("");
// //     } catch (error) {
// //       console.error(error);
// //     }
// //   }

// //   async function deleteOrder(id) {
// //     try {
// //       await axios.delete(`${API}/${id}`);
// //       setOrders((prev) => prev.filter((o) => o.id !== id));
// //     } catch (error) {
// //       console.error(error);
// //     }
// //   }

// //   if (loader) return <LoadingComponent />;

// //   const active = orders.filter((o) => !o.purchased);
// //   const bought = orders.filter((o) => o.purchased);
// //   const totalSum = bought.reduce((acc, o) => acc + Number(o.total || 0), 0);

// //   return (
// //     <>
// //       <header className="bg-white/80 p-4">
// //         <div className="h-fit items-center flex flex-col justify-between sm:flex-row">
// //           <img
// //             src="/photo_2026-12-15_20-12-10.png"
// //             alt="лого"
// //             className="w-18 rounded-2xl"
// //           />
// //           <h1 className="text-green-500 font-bold text-2xl">Заказ</h1>
// //         </div>
// //       </header>

// //       <main className="p-4 max-w-3xl m-auto space-y-8">
// //         {/* Добавить новый заказ */}
// //         <form onSubmit={handleCreate} className="flex gap-2">
// //           <input
// //             type="text"
// //             placeholder="Какой товар закупить?"
// //             value={title}
// //             onChange={(e) => setTitle(e.target.value)}
// //             className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
// //           />
// //           <button
// //             type="submit"
// //             className="px-5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 whitespace-nowrap"
// //           >
// //             + Заказ
// //           </button>
// //         </form>
// //         <Purchase />

// //         {/* Активные заказы — карточки с вводом */}
// //         <section>
// //           <h2 className="font-bold mb-3">Нужно купить ({active.length})</h2>

// //           {active.length === 0 ? (
// //             <p className="text-center text-gray-500 py-6">Всё закуплено ✅</p>
// //           ) : (
// //             <div className="space-y-3">
// //               {active.map((o) => (
// //                 <OrderCard
// //                   key={o.id}
// //                   order={o}
// //                   onSaved={(data) =>
// //                     setOrders((prev) =>
// //                       prev.map((x) => (x.id === data.id ? data : x)),
// //                     )
// //                   }
// //                   onDelete={deleteOrder}
// //                 />
// //               ))}
// //             </div>
// //           )}
// //         </section>

// //         {/* Купленные — ушли вниз, цвет другой */}
// //         {bought.length > 0 && (
// //           <section>
// //             <h2 className="font-bold mb-3 text-amber-700">
// //               Куплено ({bought.length})
// //             </h2>
// //             <div className="space-y-3">
// //               {bought.map((o) => (
// //                 <div
// //                   key={o.id}
// //                   className="relative bg-amber-50 border border-amber-200 rounded-xl p-4 flex justify-between items-center"
// //                 >
// //                   <button
// //                     onClick={() => deleteOrder(o.id)}
// //                     className="absolute top-3 right-3 text-gray-300 hover:text-red-600"
// //                   >
// //                     🗑
// //                   </button>
// //                   <div>
// //                     <p className="font-bold text-amber-800 pr-6">
// //                       {o.productName}
// //                     </p>
// //                     <p className="text-sm text-gray-600">
// //                       {o.quantity} кг × {money(o.pricePerUnit)}
// //                     </p>
// //                   </div>
// //                   <span className="font-bold">{money(o.total)}</span>
// //                 </div>
// //               ))}
// //             </div>

// //             {/* Общая сумма — когда все куплены */}
// //             {active.length === 0 && (
// //               <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4 flex justify-between items-center">
// //                 <span className="font-bold text-green-800">
// //                   Общая сумма закупок
// //                 </span>
// //                 <span className="font-bold text-xl text-green-800">
// //                   {money(totalSum)}
// //                 </span>
// //               </div>
// //             )}
// //           </section>
// //         )}
// //       </main>
// //     </>
// //   );
// // }

// // // Карточка заказа с полями внутри
// // function OrderCard({ order, onSaved, onDelete }) {
// //   const [productName, setProductName] = useState(order.productName || "");
// //   const [quantity, setQuantity] = useState(order.quantity ?? "");
// //   const [pricePerUnit, setPricePerUnit] = useState(order.pricePerUnit ?? "");
// //   const [saving, setSaving] = useState(false);

// //   const total = Number(quantity || 0) * Number(pricePerUnit || 0);

// //   // async function handleSave() {
// //   //   if (!productName.trim() || !quantity || !pricePerUnit) return;
// //   //   setSaving(true);
// //   //   try {
// //   //     const { data } = await axios.put(`${API}/${order.id}`, {
// //   //       ...order,
// //   //       productName: productName.trim(),
// //   //       quantity: Number(quantity),
// //   //       pricePerUnit: Number(pricePerUnit),
// //   //       total,
// //   //       purchased: true,
// //   //     });
// //   //     onSaved(data);
// //   //   } catch (error) {
// //   //     console.error(error);
// //   //   } finally {
// //   //     setSaving(false);
// //   //   }
// //   // }
// //   async function handleSave() {
// //     if (!productName.trim() || !quantity || !pricePerUnit) return;
// //     setSaving(true);
// //     try {
// //       const { data } = await axios.put(
// //         `${API}/${order.id}`,
// //         {
// //           productName: productName.trim(),
// //           quantity: Number(quantity),
// //           pricePerUnit: Number(pricePerUnit),
// //           total,
// //           purchased: true,
// //         },
// //         { headers: { "Content-Type": "application/json" } },
// //       );
// //       onSaved(data);
// //     } catch (error) {
// //       console.error(error);
// //     } finally {
// //       setSaving(false);
// //     }
// //   }

// //   return (
// //     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
// //       <div className="flex justify-between items-center mb-3">
// //         <span className="text-sm font-semibold text-gray-500">
// //           Заказ №{order.id}
// //         </span>
// //         <button
// //           onClick={() => onDelete(order.id)}
// //           className="text-gray-300 hover:text-red-600"
// //         >
// //           🗑
// //         </button>
// //       </div>

// //       <input
// //         type="text"
// //         placeholder="Название товара"
// //         value={productName}
// //         onChange={(e) => setProductName(e.target.value)}
// //         className="w-full border border-gray-300 rounded-lg p-2 mb-2 outline-none focus:border-green-600"
// //       />

// //       <div className="flex gap-2 mb-3">
// //         <input
// //           type="number"
// //           placeholder="Кг"
// //           value={quantity}
// //           onChange={(e) => setQuantity(e.target.value)}
// //           className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
// //         />
// //         <input
// //           type="number"
// //           placeholder="Цена за кг"
// //           value={pricePerUnit}
// //           onChange={(e) => setPricePerUnit(e.target.value)}
// //           className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
// //         />
// //       </div>

// //       <div className="flex justify-between items-center pt-2 border-t border-gray-100">
// //         <span className="text-sm text-gray-500">
// //           Сумма: <span className="font-bold text-gray-900">{money(total)}</span>
// //         </span>
// //         <button
// //           onClick={handleSave}
// //           disabled={saving}
// //           className="px-4 py-1.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50"
// //         >
// //           {saving ? "Сохраняю..." : "✓ Сохранить"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;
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
//   const [title, setTitle] = useState("");
//   // id заказа, чей диалог открыт (null — закрыт)
//   const [openId, setOpenId] = useState(null);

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

//   console.log(orders);

//   useEffect(() => {
//     getOrders();
//   }, []);

//   async function handleCreate(e) {
//     e.preventDefault();
//     if (!title.trim()) return;

//     try {
//       const { data } = await axios.post(API, {
//         productName: title.trim(),
//         quantity: null,
//         pricePerUnit: null,
//         total: null,
//         purchased: false,
//       });
//       setOrders((prev) => [data, ...prev]);
//       setTitle("");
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

//   // обновить заказ после сохранения в диалоге
//   function handleSaved(data) {
//     setOrders((prev) => [...prev.filter((x) => x.id !== data.id), data]);
//     setOpenId(null); // закрыть диалог
//   }

//   if (loader) return <LoadingComponent />;

//   const active = orders.filter((o) => !o.purchased);
//   const bought = orders.filter((o) => o.purchased);
//   const totalSum = bought.reduce((acc, o) => acc + Number(o.total || 0), 0);
//   const openOrder = orders.find((o) => o.id === openId);

//   return (
//     <>
//       <header className="bg-white/80 p-4">
//         <div className="h-fit items-center flex flex-col justify-between sm:flex-row">
//           <img
//             src="/photo_2026-12-15_20-12-10.png"
//             alt="лого"
//             className="w-18 rounded-2xl"
//           />
//         </div>
//       </header>

//       <main className="p-4 max-w-3xl m-auto space-y-8">
//         {/* Добавить новый заказ */}
//         <form onSubmit={handleCreate} className="flex gap-2">
//           <input
//             type="text"
//             placeholder="Какой товар закупить?"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
//           />
//           <button
//             type="submit"
//             className="px-5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 whitespace-nowrap"
//           >
//             + Заказ
//           </button>
//         </form>

//         <Purchase />

//         {/* Активные заказы — красивые карточки по именам */}
//         <section>
//           <h2 className="font-bold mb-3">Нужно купить ({active.length})</h2>

//           {active.length === 0 ? (
//             <p className="text-center text-gray-500 py-6">Всё закуплено ✅</p>
//           ) : (
//             <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//               {active.map((o) => (
//                 <button
//                   key={o.id}
//                   onClick={() => setOpenId(o.id)}
//                   className="group relative bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-green-400 transition-all text-left"
//                 >
//                   {/* <button
//                     onClick={(e) => {
//                       e.stopPropagation(); // не открывать диалог
//                       deleteOrder(o.id);
//                     }}
//                     className="absolute top-3 right-3 text-gray-300 hover:text-red-600"
//                   >
//                     🗑
//                   </button> */}

//                   {/* <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-lg mb-3">
//                     🛒
//                   </div> */}

//                   <p className="font-bold text-gray-800 pr-6 group-hover:text-green-700 transition-colors">
//                     {o.productName}
//                   </p>
//                   <p className="text-xs text-gray-400 mt-1">
//                     Нажмите, чтобы заполнить →
//                   </p>
//                 </button>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* Купленные — внизу */}
//         {bought.length > 0 && (
//           <section>
//             <h2 className="font-bold mb-3 text-amber-700">
//               Куплено ({bought.length})
//             </h2>
//             <div className="space-y-3">
//               {bought.map((o) => (
//                 <div
//                   key={o.id}
//                   className="relative bg-amber-50 border border-amber-200 rounded-xl p-4 flex justify-between items-center"
//                 >
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation(); // не открывать диалог
//                       deleteOrder(o.id);
//                     }}
//                     className="absolute top-3 right-3 text-gray-300 hover:text-red-600"
//                   >
//                     🗑
//                   </button>
//                   <div>
//                     <p className="font-bold text-amber-800 pr-6">
//                       {o.productName}
//                     </p>
//                     <p className="text-sm text-gray-600">
//                       {o.quantity} кг × {money(o.pricePerUnit)}
//                     </p>
//                   </div>
//                   <span className="font-bold">{money(o.total)}</span>
//                 </div>
//               ))}
//             </div>

//             {active.length === 0 && (
//               <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4 flex justify-between items-center">
//                 <span className="font-bold text-green-800">
//                   Общая сумма закупок
//                 </span>
//                 <span className="font-bold text-xl text-green-800">
//                   {money(totalSum)}
//                 </span>
//               </div>
//             )}
//           </section>
//         )}
//       </main>

//       {/* Диалог заказа */}
//       {openOrder && (
//         <OrderDialog
//           order={openOrder}
//           onSaved={handleSaved}
//           onClose={() => setOpenId(null)}
//         />
//       )}
//     </>
//   );
// }

// // Модалка-диалог с данными заказа
// function OrderDialog({ order, onSaved, onClose }) {
//   const [productName, setProductName] = useState(order.productName || "");
//   const [quantity, setQuantity] = useState(order.quantity ?? "");
//   const [pricePerUnit, setPricePerUnit] = useState(order.pricePerUnit ?? "");
//   const [saving, setSaving] = useState(false);

//   const total = Number(quantity || 0) * Number(pricePerUnit || 0);

//   async function handleSave() {
//     if (!productName.trim() || !quantity || !pricePerUnit) return;
//     setSaving(true);
//     try {
//       const { data } = await axios.put(
//         `${API}/${order.id}`,
//         {
//           productName: productName.trim(),
//           quantity: Number(quantity),
//           pricePerUnit: Number(pricePerUnit),
//           total,
//           purchased: true,
//         },
//         { headers: { "Content-Type": "application/json" } },
//       );
//       onSaved(data);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <div
//       className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
//       onClick={onClose}
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="bg-white rounded-2xl p-5 w-full max-w-md shadow-2xl"
//       >
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="font-bold text-lg text-green-700">
//             Заказ №{order.id}
//           </h3>
//           <button
//             onClick={onClose}
//             className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center"
//           >
//             ✕
//           </button>
//         </div>

//         <input
//           type="text"
//           placeholder="Название товара"
//           value={productName}
//           onChange={(e) => setProductName(e.target.value)}
//           className="w-full border border-gray-300 rounded-lg p-2 mb-2 outline-none focus:border-green-600"
//         />

//         <div className="flex gap-2 mb-4">
//           <input
//             type="number"
//             placeholder="Кг"
//             value={quantity}
//             onChange={(e) => setQuantity(e.target.value)}
//             className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
//           />
//           <input
//             type="number"
//             placeholder="Цена за кг"
//             value={pricePerUnit}
//             onChange={(e) => setPricePerUnit(e.target.value)}
//             className="w-full border border-gray-300 rounded-lg p-2 outline-none focus:border-green-600"
//           />
//         </div>

//         <div className="flex justify-between items-center pt-3 border-t border-gray-100 mb-4">
//           <span className="text-sm text-gray-500">Сумма:</span>
//           <span className="font-bold text-lg">{money(total)}</span>
//         </div>

//         <div className="flex gap-2">
//           <button
//             onClick={onClose}
//             className="flex-1 py-2.5 border border-gray-300 rounded-lg font-semibold text-gray-600 hover:bg-gray-50"
//           >
//             Закрыть
//           </button>
//           <button
//             onClick={handleSave}
//             disabled={saving}
//             className="flex-1 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50"
//           >
//             {saving ? "Сохраняю..." : "✓ Сохранить"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";
import LoadingComponent from "./components/loading";
import Purchase from "./components/purchase";

const API = "https://6a461bdaa268c8be2ce739d8.mockapi.io/fruits/zakupok";

const money = (n) => `${Number(n).toLocaleString("ru-RU")} ₽`;

// Красивое время: «16.12.2026, 17:41»
const dateTime = (s) =>
  new Date(s).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

// Заголовок группы: «Сегодня», «Вчера» или «16 декабря 2026»
function dateGroupTitle(s) {
  const d = new Date(s);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const sameDay = (a, b) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  if (sameDay(d, today)) return "Сегодня";
  if (sameDay(d, yesterday)) return "Вчера";
  return d.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function App() {
  const [orders, setOrders] = useState([]);
  const [loader, setLoader] = useState(true);
  const [title, setTitle] = useState("");
  const [openId, setOpenId] = useState(null);

  async function getOrders() {
    try {
      setLoader(true);
      const { data } = await axios.get(`${API}?sortBy=createdAt&order=desc`);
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

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;
    console.log(dateGroupTitle());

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

  function handleSaved(data) {
    setOrders((prev) => [...prev.filter((x) => x.id !== data.id), data]);
    setOpenId(null);
  }

  if (loader) return <LoadingComponent />;

  const active = orders.filter((o) => !o.purchased);
  const bought = orders.filter((o) => o.purchased);
  const totalSum = bought.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const openOrder = orders.find((o) => o.id === openId);

  // Группируем купленные по дате: { "Сегодня": [...], "Вчера": [...] }
  const grouped = {};
  for (const o of bought) {
    const key = dateGroupTitle(o.purchasedAt || o.createdAt);
    (grouped[key] = grouped[key] || []).push(o);
  }
  // Порядок групп: новые сверху
  const groupKeys = Object.keys(grouped).sort((a, b) => {
    if (a === "Сегодня") return -1;
    if (b === "Сегодня") return 1;
    if (a === "Вчера") return -1;
    if (b === "Вчера") return 1;
    // обе — обычные даты: сравниваем как даты
    const [da, db] = [
      new Date(grouped[a][0].createdAt),
      new Date(grouped[b][0].createdAt),
    ];
    return db - da;
  });

  return (
    <>
      <header className="bg-white/80 p-4">
        <div className="h-fit items-center flex flex-col justify-between sm:flex-row">
          <img
            src="/photo_2026-12-15_20-12-10.png"
            alt="лого"
            className="w-18 rounded-2xl"
          />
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

        <Purchase className="" />

        {/* Активные заказы */}
        <section>
          <h2 className="font-bold mb-3">Нужно купить ({active.length})</h2>

          {active.length === 0 ? (
            <p className="text-center text-gray-500 py-6">Всё закуплено ✅</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {active.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setOpenId(o.id)}
                  className="group relative bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-green-400 transition-all text-left"
                >
                  <p className="font-bold text-gray-800 pr-6 group-hover:text-green-700 transition-colors">
                    {o.productName}
                  </p>
                  <p
                    className={`text-xs text-gray-400 mt-1 ${o.isActiv ? `text-red-500` : `text-yellow-800`}`}
                  >
                    {o.isActiv ? "Ещё не куплено" : "Куплено ✅"}
                  </p>
                  <p className="text-xs text-green-600 mt-1 font-medium">
                    Нажмите, чтобы заполнить →
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Купленные — сгруппированы по дате */}
        {bought.length > 0 && (
          <section>
            <h2 className="font-bold mb-3 text-amber-700">
              Куплено ({bought.length})
            </h2>

            {groupKeys.map((key) => {
              const daySum = grouped[key].reduce(
                (acc, o) => acc + Number(o.total || 0),
                0,
              );
              return (
                <div key={key} className="mb-6">
                  {/* Заголовок группы с суммой за день */}
                  <div className="flex justify-between items-center mb-2 px-1">
                    <h3 className="text-sm font-bold text-amber-700 uppercase tracking-wide">
                      {key}
                    </h3>
                    <span className="text-sm font-semibold text-amber-600">
                      {money(daySum)}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {grouped[key].map((o) => (
                      <div
                        key={o.id}
                        className="relative bg-amber-50 border border-amber-200 rounded-xl p-4 flex justify-between items-center"
                      >
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteOrder(o.id);
                          }}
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
                          <p className="text-xs text-gray-400 mt-0.5">
                            Куплено: {dateTime(o.purchasedAt || o.createdAt)}
                          </p>
                        </div>
                        <span className="font-bold">{money(o.total)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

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

      {/* Диалог заказа */}
      {openOrder && (
        <OrderDialog
          order={openOrder}
          onSaved={handleSaved}
          onClose={() => setOpenId(null)}
        />
      )}
    </>
  );
}

// Модалка-диалог с данными заказа
function OrderDialog({ order, onSaved, onClose }) {
  const [productName, setProductName] = useState(order.productName || "");
  const [quantity, setQuantity] = useState(order.quantity ?? "");
  const [pricePerUnit, setPricePerUnit] = useState(order.pricePerUnit ?? "");
  const [saving, setSaving] = useState(false);

  const total = Number(quantity || 0) * Number(pricePerUnit || 0);

  // async function handleSave() {
  //   if (!productName.trim() || !quantity || !pricePerUnit) return;
  //   setSaving(true);
  //   try {
  //     const { data } = await axios.put(
  //       `${API}/${order.id}`,
  //       {
  //         productName: productName.trim(),
  //         quantity: Number(quantity),
  //         pricePerUnit: Number(pricePerUnit),
  //         total,
  //         purchased: true,
  //         createdAt: new Date.toLocaleDateString("ru-RU"),
  //       },
  //       { headers: { "Content-Type": "application/json" } },
  //     );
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
          purchasedAt: new Date().toISOString(), // ← реальный момент сохранения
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
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl p-5 w-full max-w-md shadow-2xl"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-green-700">
            Заказ №{order.id}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <input
          type="text"
          placeholder="Название товара"
          value={productName}
          onChange={() => `setProductName(e.target.value)`}
          className="w-full border border-gray-300 rounded-lg p-2 mb-2 outline-none focus:border-green-600"
        />

        <div className="flex gap-2 mb-4">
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

        <div className="flex justify-between items-center pt-3 border-t border-gray-100 mb-4">
          <span className="text-sm text-gray-500">Сумма:</span>
          <span className="font-bold text-lg">{money(total)}</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-gray-300 rounded-lg font-semibold text-gray-600 hover:bg-gray-50"
          >
            Закрыть
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            {saving ? "Сохраняю..." : "✓ Сохранить"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
