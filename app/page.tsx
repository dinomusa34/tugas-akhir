"use client";

import React, { useState, useEffect, useMemo } from "react";

const ShieldCheckIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const UserIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const LogOutIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);

const PlusCircleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const CheckCircleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const RefreshIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
);

type RoleType = "admin" | "customer";

interface UserProfile {
    name: string;
    email: string;
    role: RoleType;
}

interface Order {
    id: string;
    customerName: string;
    customerEmail: string;
    serviceType: string;
    weight: number;
    totalPrice: number;
    status: string;
    date: string;
    notes: string;
}

const STATUS_STEPS = ["Pickup", "Washing", "Drying", "Ironing", "Ready", "Completed"];

const INITIAL_ORDERS: Order[] = [
    {
        id: "ORD-1001",
        customerName: "Budi",
        customerEmail: "budi@example.com",
        serviceType: "Wash & Fold",
        weight: 4.5,
        totalPrice: 67500,
        status: "Washing",
        date: "2026-06-06 08:30",
        notes: "Deterjen wangi lavender tanpa pelembut berlebih"
    },
    {
        id: "ORD-1002",
        customerName: "siti",
        customerEmail: "siti@example.com",
        serviceType: "Dry Cleaning",
        weight: 2.0,
        totalPrice: 80000,
        status: "Ironing",
        date: "2026-06-06 10:15",
        notes: "Jas formal, mohon hati-hati lipatan"
    }
];

export default function LaundryAppPage() {
    const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
    const [orders, setOrders] = useState<Order[]>(() => {
        if (typeof window === "undefined") return INITIAL_ORDERS;
        try {
            const saved = localStorage.getItem("laundry_app_next_orders");
            return saved ? JSON.parse(saved) : INITIAL_ORDERS;
        } catch (e) {
            return INITIAL_ORDERS;
        }
    });
    const [activeTab, setActiveTab] = useState<"dashboard" | "new_order">("dashboard");
    const [notification, setNotification] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

    // Form inputs
    const [newService, setNewService] = useState<string>("Wash & Fold");
    const [newWeight, setNewWeight] = useState<number | string>(3);
    const [newNotes, setNewNotes] = useState<string>("");

    useEffect(() => {
        try {
            localStorage.setItem("laundry_app_next_orders", JSON.stringify(orders));
        } catch (e) {
            console.error("Failed to save orders to localStorage", e);
        }
    }, [orders]);

    const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3500);
    };

    const handleLogin = (role: RoleType) => {
        if (role === "admin") {
            setCurrentUser({ name: "RAJAJOWASH", email: "@RAJAJOWASH.com", role: "admin" });
            showToast("Berhasil masuk sebagai Administrator");
        } else {
            setCurrentUser({ name: "Dino Mahendra Musa", email: "dinomahen@example.com", role: "customer" });
            showToast("Berhasil masuk sebagai Pelanggan");
        }
    };

    const handleLogout = () => {
        setCurrentUser(null);
        showToast("Anda telah keluar dari sistem", "info");
    };

    const handleCreateOrder = (e: React.FormEvent) => {
        e.preventDefault();
        const weightNum = typeof newWeight === 'number' ? newWeight : parseFloat(newWeight);
        if (isNaN(weightNum) || weightNum <= 0) {
            showToast("Berat cucian tidak valid", "error");
            return;
        }

        let rate = 15000;
        if (newService === "Dry Cleaning") rate = 40000;
        if (newService === "Express Wash") rate = 20000;
        if (newService === "Iron Only") rate = 10000;

        const totalPrice = weightNum * rate;
        const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");

        const newOrder: Order = {
            id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
            customerName: currentUser?.name || "Pelanggan",
            customerEmail: currentUser?.email || "customer@example.com",
            serviceType: newService,
            weight: weightNum,
            totalPrice: totalPrice,
            status: "Pickup",
            date: nowStr,
            notes: newNotes.trim() || "-"
        };

        setOrders([newOrder, ...orders]);
        setNewNotes("");
        setNewWeight(3);
        setActiveTab("dashboard");
        showToast("Pesanan laundry baru berhasil dibuat!");
    };

    const handleUpdateStatus = (orderId: string, nextStatus: string) => {
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: nextStatus } : o));
        showToast(`Status pesanan ${orderId} diperbarui ke ${nextStatus}`);
    };

    const filteredOrders = useMemo(() => {
        if (!currentUser) return [];
        if (currentUser.role === "admin") return orders;
        return orders.filter(o => o.customerEmail === currentUser.email);
    }, [orders, currentUser]);

    const formatIDR = (val: number) => {
        return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
    };

    if (!currentUser) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-sky-100 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-blue-100 p-8">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-2xl shadow-md mb-4">
                            <RefreshIcon className="w-8 h-8 animate-spin" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">RAJAJOWASH</h1>
                        <p className="text-sm text-gray-500 mt-1">Murah,Aman,Bersih,Terpercaya</p>
                    </div>

                    <div className="space-y-4">
                        <button
                            onClick={() => handleLogin("customer")}
                            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-xl border border-gray-300 shadow-sm transition"
                        >
                            <UserIcon className="w-5 h-5 text-blue-600" />
                            Masuk sebagai Pelanggan
                        </button>

                        <button
                            onClick={() => handleLogin("admin")}
                            className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition"
                        >
                            <ShieldCheckIcon className="w-5 h-5" />
                            Masuk sebagai Administrator
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800">
            {notification && (
                <div className="fixed top-5 right-5 z-50">
                    <div className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white font-medium ${
                        notification.type === "error" ? "bg-red-600" : "bg-emerald-600"
                    }`}>
                        <CheckCircleIcon className="w-5 h-5" />
                        <span>{notification.message}</span>
                    </div>
                </div>
            )}

            <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold">
                            RW
                        </div>
                        <div>
                            <span className="font-bold text-lg text-gray-900">RAJAJOWASH</span>
                            <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded-full border border-blue-200">
                                {currentUser.role === "admin" ? "Admin" : "Pelanggan"}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <div className="text-sm font-semibold text-gray-800">{currentUser.name}</div>
                            <div className="text-xs text-gray-500">{currentUser.email}</div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-600 px-3.5 py-2 rounded-xl text-sm font-medium transition border border-gray-200"
                        >
                            <LogOutIcon className="w-4 h-4" />
                            <span>Keluar</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {activeTab === "dashboard" && "Dashboard Pesanan"}
                            {activeTab === "new_order" && "Buat Pesanan Baru"}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">Kelola dan pantau status cucian secara transparan.</p>
                    </div>

                    <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-gray-200 shadow-xs">
                        <button
                            onClick={() => setActiveTab("dashboard")}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                                activeTab === "dashboard" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                            }`}
                        >
                            Daftar Pesanan
                        </button>
                        {currentUser.role === "customer" && (
                            <button
                                onClick={() => setActiveTab("new_order")}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                                    activeTab === "new_order" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                <PlusCircleIcon className="w-4 h-4" />
                                Pesan Laundry
                            </button>
                        )}
                    </div>
                </div>

                {activeTab === "dashboard" && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
                                <div className="text-xs font-semibold text-gray-400 uppercase">Total Pesanan</div>
                                <div className="text-2xl font-bold text-gray-900 mt-2">{filteredOrders.length}</div>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
                                <div className="text-xs font-semibold text-gray-400 uppercase">Sedang Diproses</div>
                                <div className="text-2xl font-bold text-blue-600 mt-2">
                                    {filteredOrders.filter(o => o.status !== "Completed" && o.status !== "Ready").length}
                                </div>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
                                <div className="text-xs font-semibold text-gray-400 uppercase">Selesai</div>
                                <div className="text-2xl font-bold text-emerald-600 mt-2">
                                    {filteredOrders.filter(o => o.status === "Completed").length}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h3 className="font-semibold text-gray-800">Riwayat & Status Cucian</h3>
                            </div>

                            {filteredOrders.length === 0 ? (
                                <div className="p-12 text-center text-gray-500">Belum ada pesanan laundry.</div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse min-w-[700px]">
                                        <thead>
                                            <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase">
                                                <th className="py-3 px-6">ID & Waktu</th>
                                                <th className="py-3 px-6">Pelanggan</th>
                                                <th className="py-3 px-6">Layanan</th>
                                                <th className="py-3 px-6">Total Harga</th>
                                                <th className="py-3 px-6">Status</th>
                                                {currentUser.role === "admin" && <th className="py-3 px-6 text-right">Aksi</th>}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 text-sm">
                                            {filteredOrders.map(order => (
                                                <tr key={order.id} className="hover:bg-gray-50/50">
                                                    <td className="py-4 px-6">
                                                        <div className="font-semibold text-blue-600">{order.id}</div>
                                                        <div className="text-xs text-gray-400">{order.date}</div>
                                                    </td>
                                                    <td className="py-4 px-6">
                                                        <div className="font-medium text-gray-900">{order.customerName}</div>
                                                        <div className="text-xs text-gray-500">{order.customerEmail}</div>
                                                    </td>
                                                    <td className="py-4 px-6">
                                                        <div className="font-medium">{order.serviceType}</div>
                                                        <div className="text-xs text-gray-500">{order.weight} kg</div>
                                                    </td>
                                                    <td className="py-4 px-6 font-semibold">{formatIDR(order.totalPrice)}</td>
                                                    <td className="py-4 px-6">
                                                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    {currentUser.role === "admin" && (
                                                        <td className="py-4 px-6 text-right">
                                                            <select
                                                                value={order.status}
                                                                onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                                                className="text-xs border border-gray-300 rounded-lg px-2 py-1 bg-white"
                                                            >
                                                                {STATUS_STEPS.map(step => (
                                                                    <option key={step} value={step}>{step}</option>
                                                                ))}
                                                            </select>
                                                        </td>
                                                    )}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === "new_order" && currentUser.role === "customer" && (
                    <div className="max-w-xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-xs p-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Formulir Pesanan Baru</h3>
                        <form onSubmit={handleCreateOrder} className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Jenis Layanan</label>
                                <select
                                    value={newService}
                                    onChange={(e) => setNewService(e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                                >
                                    <option value="Wash & Fold">Wash & Fold - Rp 15.000 / kg</option>
                                    <option value="Dry Cleaning">Dry Cleaning - Rp 40.000 / kg</option>
                                    <option value="Express Wash">Express Wash - Rp 20.000 / kg</option>
                                    <option value="Iron Only">Iron Only - Rp 10.000 / kg</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Estimasi Berat (kg)</label>
                                <input
                                    type="number"
                                    step="0.5"
                                    min="0.5"
                                    value={newWeight}
                                    onChange={(e) => setNewWeight(e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Catatan Tambahan</label>
                                <textarea
                                    rows={3}
                                    value={newNotes}
                                    onChange={(e) => setNewNotes(e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                                    placeholder="Contoh: Pewangi lavender"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("dashboard")}
                                    className="px-5 py-2.5 rounded-xl border text-sm font-medium text-gray-700"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 rounded-xl bg-blue-600 text-sm font-medium text-white shadow-md hover:bg-blue-700"
                                >
                                    Kirim Pesanan
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </main>
        </div>
    );
};