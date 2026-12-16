// import React from "react";

// function Purchase() {
//   return (
//     <div
//       className="rounded font-mono p-2 shadow shadow-green-600 border-1 border-green-500
//     "
//     >
//       Не стремись заработать больше, обманывая людей. Стремись заработать
//       честно, чтобы в твоём заработке был баракат.
//     </div>
//   );
// }

// export default Purchase;
import React from "react";

function Purchase() {
  return (
    <div className="relative max-w-3xl m-auto mt-4 mb-4 px-4">
      <div className="bg-gradient-to-br from-green-50 to-emerald-100 border border-green-200 rounded-2xl p-5 shadow-md shadow-green-600/10">
        <div className="flex gap-4">
          {/* Иконка */}
          <div className="shrink-0 w-11 h-11 bg-green-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xl">🌱</span>
          </div>

          {/* Текст */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-green-700 mb-1">
              Напутствие дня
            </p>
            <p className="text-gray-800 leading-relaxed">
              Не стремись заработать больше, обманывая людей. Стремись
              заработать честно, чтобы в твоём заработке был{" "}
              <span className="font-semibold text-green-800">баракат</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Декоративная полоска слева */}
      <div className="absolute left-0 top-4 bottom-4 w-1.5 bg-green-600 rounded-full" />
    </div>
  );
}

export default Purchase;
