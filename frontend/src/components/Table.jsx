const Table = ({ columns, data, renderActions }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

      <table className="w-full">

        {/* HEAD */}
        <thead className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white">

          <tr>

            {columns.map((col, index) => (
              <th
                key={index}
                className="p-5 text-left font-semibold"
              >
                {col}
              </th>
            ))}

            <th className="p-5">
              Actions
            </th>

          </tr>

        </thead>

        {/* BODY */}
        <tbody>

          {data.length > 0 ? (

            data.map((item, index) => (

              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition"
              >

                {Object.values(item).map((value, i) => (

                  <td
                    key={i}
                    className="p-5 text-gray-700"
                  >
                    {value}
                  </td>

                ))}

                <td className="p-5">
                  {renderActions(item)}
                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan={columns.length + 1}
                className="text-center py-10 text-gray-500"
              >
                No Data Found
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
};

export default Table;