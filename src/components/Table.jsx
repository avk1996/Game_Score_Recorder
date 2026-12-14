import { useState, useEffect } from "react";

function Table({ number_of_columns, playerRows }) {
  const [numCols, setNumCols] = useState(number_of_columns);
  const [rows, setRows] = useState([Array(3).fill("")]);
  const players = Array.isArray(playerRows) ? playerRows : [];

  const addRow = () => {
    console.log("Columns for each row: " + numCols + " " + number_of_columns);
    setRows((prev) => [...prev, Array(numCols).fill("")]);
  };

  useEffect(() => {
    console.log(
      JSON.stringify(playerRows) + " " + number_of_columns + " " + numCols,
    );
    changeCols();
  }, [number_of_columns]);

  const changeCols = () => {
    setNumCols(number_of_columns);
    setRows((prev) =>
      prev.map((row) =>
        Array.from({ length: number_of_columns }, (_, i) => row[i] ?? ""),
      ),
    );
  };

  const updateCell = (r, c, val) => {
    setRows((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((cell, ci) => (ci === c ? val : cell)) : row,
      ),
    );
  };

  return (
    <div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {players.map((player, i) => (
              <th
                key={player.id}
                className="border border-gray-300 bg-gray-100 px-3 py-2 text-left text-sm"
              >
                {player.p_name || `player ${i + 1}`}
              </th>
            ))}
            <th className="border border-gray-300 bg-gray-100 px-3 py-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c} className="border border-gray-300 px-3 py-2">
                  <input
                    value={cell}
                    onChange={(e) => updateCell(r, c, e.target.value)}
                    className="w-full outline-none"
                  />
                </td>
              ))}
              <td className="border border-gray-300 px-3 py-2 text-center">
                {
                  <button
                    onClick={addRow}
                    className="text-blue-600 hover:text-blue-800 text-xl leading-none"
                  >
                    ➕
                  </button>
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
