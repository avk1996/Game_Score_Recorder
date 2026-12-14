import { useState, useEffect } from "react";

function Table({ number_of_columns, playerRows }) {
  const players = Array.isArray(playerRows) ? playerRows : [];
  const colCount = Math.max(number_of_columns, players.length, 1);

  const [rows, setRows] = useState(() => [Array(colCount).fill("")]);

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

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          <th className="p-2">Round</th>
          {players.map((player, i) => (
            <th key={player.id ?? i} className="p-2">
              <span className="bg-purple-400 rounded-xl px-3 py-1 cursor-pointer">
                {player.p_name || `Player ${i + 1}`}
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex} className="bg-pink-400">
            <td className="p-2 font-bold">Round {rowIndex + 1}</td>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className="p-1">
                <input
                  className="p-2 w-full rounded-sm bg-green-100 font-mono"
                  value={cell}
                  onChange={(e) =>
                    updateCell(rowIndex, cellIndex, e.target.value)
                  }
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={colCount + 1} className="p-2 text-center">
            <button type="button" onClick={addRow}>
              Add ➕
            </button>
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

export default Table;
