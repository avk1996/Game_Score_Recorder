import { useState, useEffect } from "react";

function Table({
  number_of_columns,
  playerRows,
  columnSums,
  rows,
  setRows,
  game,
}) {
  const players = Array.isArray(playerRows) ? playerRows : [];
  const colCount = Math.max(number_of_columns, players.length);
  let order = game === "Licence" ? "des" : "asc";
  const [rankFactor] = useState(order);

  useEffect(() => {
    setRows((prev) =>
      prev.map((row) =>
        Array.from({ length: colCount }, (_, i) => row[i] ?? ""),
      ),
    );
  }, [colCount]);

  const addRow = () => {
    setRows((prev) => [...prev, Array(colCount).fill("")]);
  };

  const updateCell = (r, c, val) => {
    setRows((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((cell, ci) => (ci === c ? val : cell)) : row,
      ),
    );
  };

  const ranked = columnSums
    .map((total, i) => ({ total, index: i }))
    .sort((a, b) =>
      rankFactor === "asc" ? a.total - b.total : b.total - a.total,
    )
    .map((entry, rank) => ({ ...entry, rank: rank + 1 }));

  const rankByCol = ranked.map((r) => ({
    player: r.index,
    rank: r.rank,
  }));

  const rankMap = {};
  ranked.forEach((r) => {
    rankMap[r.index] = r.rank;
  });

  return (
    <table className="w-full border-collapse min-w-[600px]">
      <thead>
        <tr>
          <th className="border-2 border-black bg-purple-100 p-2 m-2 cursor-pointer">
            Round
          </th>
          {players.map((player, i) => {
            const rank = rankMap[i];
            return (
              <th key={player.id ?? i} className="p-2">
                <div className="text-2xl pb-1">{rank === 1 ? "👑" : rank}</div>
                <span className="bg-purple-400 rounded-xl px-3 py-1 cursor-pointer">
                  {player.p_name || `Player ${i + 1}`}
                </span>
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            <td className="border-2 border-black font-bold text-center bg-purple-200">
              <div>{rowIndex + 1}</div>
            </td>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className="p-1">
                <input
                  className="text-center scale-90 border-2 border-black p-2 w-full rounded-xl bg-green-100 font-mono transition-all ease-in-out duration-300 hover:scale-100"
                  value={cell}
                  placeholder="score"
                  onChange={(e) =>
                    updateCell(rowIndex, cellIndex, e.target.value)
                  }
                  type="number"
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="font-bold p-2 text-center font-mono">
          <td className="p-2">Total</td>
          {columnSums.map((total, i) => (
            <td key={i} className="border-2 border-black bg-purple-200">
              {total}
            </td>
          ))}
        </tr>
        <tr>
          <td colSpan={colCount + 1} className="p-2 text-center">
            <button
              type="button"
              className="border-2 border-black pr-2 pl-2 pt-1 pb-1 rounded-md transition-all duration-300 ease-in-out hover:bg-purple-200 hover:shadow-lg hover:translate-y-1"
              onClick={addRow}
            >
              Add ✨
            </button>
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

export default Table;
