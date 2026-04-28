export default function StudentHistory({student, history}) {

    if (history.length === 0) {
        return (
            <div className="bg-white rounded-lg p-6">
                <h3 className="font-semibold text-gray-700 mb-2">${student.name} (${student.id})</h3>
                <p className="text-gray-500">No attendance records found for the selected date range</p>
            </div>
        );
    }

    // Calculate summary
    const summary = {
        totalDays: history.length,
        present: history.filter(h => h.status === 'present').length,
        absent: history.filter(h => h.status === 'absent').length,
        late: history.filter(h => h.status === 'late').length
    };

    summary.attendanceRate = ((summary.present / summary.totalDays) * 100).toFixed(1);

    return (
        <div className="bg-white rounded-lg p-6">
            <h3 className="font-semibold text-gray-700 mb-4">{student.name} ({student.id})</h3>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                    <div className="text-sm font-medium text-blue-700">Total Days</div>
                    <div className="text-lg font-bold text-blue-800">{summary.totalDays}</div>
                </div>
                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                    <div className="text-sm font-medium text-green-700">Present</div>
                    <div className="text-lg font-bold text-green-800">{summary.present}</div>
                </div>
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                    <div className="text-sm font-medium text-red-700">Absent</div>
                    <div className="text-lg font-bold text-red-800">{summary.absent}</div>
                </div>
                <div className="bg-purple-50 p-3 rounded border-l-4 border-purple-500">
                    <div className="text-sm font-medium text-purple-700">Attendance Rate</div>
                    <div className="text-lg font-bold text-purple-800">{summary.attendanceRate}%</div>
                </div>
            </div>

            {/* Detailed History */}
            <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="border border-gray-300 p-2 text-left">Date</th>
                            <th className="border border-gray-300 p-2 text-center">Status</th>
                            <th className="border border-gray-300 p-2 text-left">Remarks</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((record,index) => (
                            <tr key={index}>
                                <td className="border border-gray-300 p-2">{record.date}</td>

                                <td className="border border-gray-300 p-2 text-center">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                                        record.status === 'present' ? 'bg-green-100 text-green-800' :
                                          record.status === 'absent' ? 'bg-red-100 text-red-800' :
                                          'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                                    </span>
                                </td>
                                <td className="border border-gray-300 p-2">{record.note || '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}