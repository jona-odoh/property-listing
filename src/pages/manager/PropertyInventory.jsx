import React from 'react';
import ManagerLayout from '../../layouts/ManagerLayout';

const PropertyInventory = () => {
  return (
    <ManagerLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Property Inventory</h1>
          <p className="text-slate-500 mt-1">Efficiently manage and track your real estate portfolio data.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-lg">file_download</span>
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-lg">add</span>
            Add Property
          </button>
        </div>
      </div>
      {/* Filters & Search Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm placeholder:text-slate-400" placeholder="Search by property name, address, or owner..." type="text" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-lg border border-transparent hover:border-slate-200 transition-all cursor-pointer">
              <span className="material-symbols-outlined text-slate-500 text-lg">filter_list</span>
              <span className="text-sm font-medium">Status: All</span>
              <span className="material-symbols-outlined text-slate-400 text-lg">expand_more</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-lg border border-transparent hover:border-slate-200 transition-all cursor-pointer">
              <span className="material-symbols-outlined text-slate-500 text-lg">category</span>
              <span className="text-sm font-medium">Category: All Types</span>
              <span className="material-symbols-outlined text-slate-400 text-lg">expand_more</span>
            </div>
            <button className="p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <span className="material-symbols-outlined">refresh</span>
            </button>
          </div>
        </div>
      </div>
      {/* Data Table Container */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Property Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Units</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Value/Rent</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {/* Row 1 */}
              <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" alt="Property" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACtnVf4IIo8_EdRoTftVG4LYPscto5VQT_glAEC6zD7p5MUxna9b0N0Qk5iyh4p2VIGApuSg4seohGRNhtS4L6TxttZtcJsAiOMdLUe6RnBw4fN0rCw0KMzuF0cmzVDNPKt5dJOutsF2GGF-WdBO3X94qIOgEa8P2W_WZyRHh8BvBbm0zb0t8EbN1oh7_Otyf-9NBjXZbmVqRRk_kIM5lyzW5kqnnCzarOWGeRiJKHW_x2k2H3pSWNw88qJ6_mMh9QDHMU8Z-w_bA" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Sunset Ridge Apartments</p>
                      <p className="text-sm text-slate-500">1244 Bluegrass Way, Austin, TX</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">Residential</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500"></span>
                    <span className="text-sm font-medium text-emerald-600">Occupied (94%)</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-semibold">120 Units</p>
                  <p className="text-xs text-slate-400">113 Active Leases</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">$240,500/mo</p>
                  <p className="text-xs text-slate-400">Avg. $2,128/unit</p>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">visibility</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 2 */}
              <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" alt="Property" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVaDpxQj_unAXByFfGeZO1_P082uoBzr4DnJqqlYwpboCwClhl7I62-AD4liRWuZAQDFHxqeSQJ1csI0DZOUJyFpzof7IFPNt_KXcRhp1z4L1T0P9DRAi9LMRY5Uuq17SmAXiFNLmIUDgBQSsloN4gfpxqMis1v0Z1CkiKbOT0uA-aTLpYKahPIiuPVS-dtX_6EWfb551hTeTGxdQpfiLcI3RjNd7HxkFHN-TJ4Ib9_S66bJMiULLDs1BIFjYC-lN4wSuQfqpXLY0" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Tech Plaza Tower</p>
                      <p className="text-sm text-slate-500">450 Innovation Dr, San Jose, CA</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2.5 py-1 rounded-md bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-wider">Commercial</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-amber-500"></span>
                    <span className="text-sm font-medium text-amber-600">Vacant (40%)</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-semibold">12 Suites</p>
                  <p className="text-xs text-slate-400">7 Active Leases</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">$85,200/mo</p>
                  <p className="text-xs text-slate-400">Industrial Lease</p>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">visibility</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 3 */}
              <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" alt="Property" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNfq9LxITsdVz6rs2IDNjajn3Qwl9QPZE_g4FN7q6coM7jxoEzblLu_4pa7124PGiJ0OdrSU87UZrrEk2xHHDXxHha__0JqXOF7vJrz1RUA2dyBLllVJYMA_bpaS81JRRYTns8wQFEYSb1J1H_9khs3tMlRoDxKypsF4K8XSqKaX4qFYTjW2KQUtaMPMnqCtTnzJrmNqMPSgvDYdbhKAztAOTYY7XQ_Mmyp5t4dJJ7Z7QxM0Cq02amcGg7MXEi47SJEfNgenu-5vM" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Azure Bay Villa</p>
                      <p className="text-sm text-slate-500">89 Coastline Blvd, Miami, FL</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">Residential</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500"></span>
                    <span className="text-sm font-medium text-emerald-600">Occupied (100%)</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-semibold">1 Unit</p>
                  <p className="text-xs text-slate-400">Single Family Home</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">$12,500/mo</p>
                  <p className="text-xs text-slate-400">Short-term Enabled</p>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">visibility</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 4 */}
              <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" alt="Property" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbxNBZ5dW5Cpw44AhIN6FL5xVWvizNAripYrH6CeKAAZFX_oGe923cOoxsN5Drq5yPrXziMGRFF4-mZlJGzX4vhIdP99e-AYmw8XkTiH3eVpxIglNunIgitkzsUtOFOZTHyfnEsFFpy9hL9HIATUwklqhj0srMQ1h4U6TZbAzE0T9AK70Vjzeh81oHoQcQpqPZrMol2wsuaU9Lp1rZ-gNyETMNhSMOYfvctoSdPZXvEl1h66DjxCLFswM58ZsyTYt3mwgaLy8iNdI" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Heritage Lofts</p>
                      <p className="text-sm text-slate-500">22 Historic Sq, Charleston, SC</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">Residential</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500"></span>
                    <span className="text-sm font-medium text-emerald-600">Occupied (88%)</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-semibold">45 Units</p>
                  <p className="text-xs text-slate-400">40 Active Leases</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">$92,000/mo</p>
                  <p className="text-xs text-slate-400">Avg. $2,300/unit</p>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">visibility</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Pagination Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800">
          <div className="text-sm text-slate-500 font-medium">
            Showing <span className="text-slate-900 dark:text-white font-bold">1 - 4</span> of <span className="text-slate-900 dark:text-white font-bold">124</span> properties
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg text-slate-400 hover:text-primary transition-colors disabled:opacity-50" disabled>
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <button className="size-9 flex items-center justify-center rounded-lg bg-primary text-white text-sm font-bold">1</button>
            <button className="size-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-medium transition-colors">2</button>
            <button className="size-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-medium transition-colors">3</button>
            <span className="px-1 text-slate-400">...</span>
            <button className="size-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-medium transition-colors">32</button>
            <button className="p-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </ManagerLayout>
  );
};

export default PropertyInventory;
