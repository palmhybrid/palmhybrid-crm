"use client";

import { useState, useEffect } from "react";

type Customer = {
  name: string;
  phone: string;
  total: number;
  remain: number;
  price: number;
  signature?: string;
};

type SessionLog = {
  customerName: string;
  date: string;
};

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [logs, setLogs] = useState<SessionLog[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    total: "",
    price: "",
    signature: "",
  });

  useEffect(() => {
    const savedCustomers = localStorage.getItem("customers");
    const savedLogs = localStorage.getItem("logs");

    if (savedCustomers) {
      setCustomers(JSON.parse(savedCustomers));
    } else {
      setCustomers([
        {
          name: "สมชาย ใจดี",
          phone: "0812345678",
          total: 24,
          remain: 1,
          price: 18000,
        },
        {
          name: "วิภา สุขใจ",
          phone: "0899999999",
          total: 12,
          remain: 4,
          price: 12000,
        },
      ]);
    }

    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "customers",
      JSON.stringify(customers)
    );
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(
      "logs",
      JSON.stringify(logs)
    );
  }, [logs]);

  const addCustomer = () => {
    if (!newCustomer.name) return;

    setCustomers([
      ...customers,
      {
        name: newCustomer.name,
        phone: newCustomer.phone,
        total: Number(newCustomer.total),
        remain: Number(newCustomer.total),
        price: Number(newCustomer.price),
        signature: newCustomer.signature,
      },
    ]);

    setNewCustomer({
      name: "",
      phone: "",
      total: "",
      price: "",
      signature: "",
    });

    setShowForm(false);
  };

  const finishSession = (index: number) => {
    const updated = [...customers];

    if (updated[index].remain > 0) {
      updated[index].remain -= 1;

      setLogs([
        {
          customerName: updated[index].name,
          date: new Date().toLocaleString("th-TH"),
        },
        ...logs,
      ]);
    }

    setCustomers(updated);
  };

  const deleteCustomer = (index: number) => {
    if (!confirm("ลบลูกค้าคนนี้ ?")) return;

    setCustomers(
      customers.filter((_, i) => i !== index)
    );
  };

  const resetData = () => {
    if (!confirm("ล้างข้อมูลทั้งหมด ?")) return;

    localStorage.clear();
    location.reload();
  };

  const totalRevenue = customers.reduce(
    (sum, customer) => sum + customer.price,
    0
  );

  const nearExpire = customers.filter(
    (customer) => customer.remain <= 3
  ).length;

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-4xl font-bold">
          PalmHybrid CRM
        </h1>

        <button
          onClick={resetData}
          className="bg-red-700 px-4 py-2 rounded"
        >
          รีเซ็ตข้อมูล
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="font-bold">
            ลูกค้าทั้งหมด
          </h2>
          <p className="text-3xl mt-2">
            {customers.length}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="font-bold">
            ยอดขายรวม
          </h2>
          <p className="text-3xl mt-2">
            {totalRevenue.toLocaleString()}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="font-bold">
            ใกล้หมดคอร์ส
          </h2>
          <p className="text-3xl mt-2">
            {nearExpire}
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">
            รายชื่อลูกค้า
          </h2>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 px-4 py-2 rounded-lg"
          >
            + เพิ่มลูกค้า
          </button>
        </div>

        {showForm && (
          <div className="bg-zinc-800 p-4 rounded-lg mb-4 space-y-2">
            <input
              placeholder="ชื่อ"
              className="w-full p-2 text-black rounded"
              value={newCustomer.name}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  name: e.target.value,
                })
              }
            />

            <input
              placeholder="เบอร์โทร"
              className="w-full p-2 text-black rounded"
              value={newCustomer.phone}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  phone: e.target.value,
                })
              }
            />

            <input
              placeholder="จำนวนคอร์ส"
              className="w-full p-2 text-black rounded"
              value={newCustomer.total}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  total: e.target.value,
                })
              }
            />

            <input
              placeholder="ราคา"
              className="w-full p-2 text-black rounded"
              value={newCustomer.price}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  price: e.target.value,
                })
              }
            />

            <input
              placeholder="ลายเซ็นลูกค้า"
              className="w-full p-2 text-black rounded"
              value={newCustomer.signature}
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  signature: e.target.value,
                })
              }
            />

            <button
              onClick={addCustomer}
              className="bg-green-600 px-4 py-2 rounded"
            >
              บันทึกลูกค้า
            </button>
          </div>
        )}

        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-700 text-left">
              <th className="py-3">ชื่อ</th>
              <th>เบอร์โทร</th>
              <th>คอร์ส</th>
              <th>คงเหลือ</th>
              <th>ราคา</th>
              <th>ลายเซ็น</th>
              <th>จัดการ</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer, index) => (
              <tr
                key={index}
                className="border-b border-zinc-800"
              >
                <td>{customer.name}</td>
                <td>{customer.phone}</td>
                <td>{customer.total} ครั้ง</td>

                <td>
                  <span
                    className={
                      customer.remain <= 3
                        ? "text-red-400 font-bold"
                        : ""
                    }
                  >
                    {customer.remain} ครั้ง
                  </span>
                </td>

                <td>
                  {customer.price.toLocaleString()}
                </td>

                <td>
                  {customer.signature || "-"}
                </td>

                <td className="space-x-2">
                  <button
                    disabled={customer.remain === 0}
                    onClick={() =>
                      finishSession(index)
                    }
                    className="bg-green-600 px-3 py-1 rounded disabled:bg-zinc-700"
                  >
                    เทรนจบ
                  </button>

                  <button
                    onClick={() =>
                      deleteCustomer(index)
                    }
                    className="bg-red-600 px-3 py-1 rounded"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-zinc-900 rounded-xl p-6 mt-6">
        <h2 className="text-xl font-bold mb-4">
          ประวัติการเทรน
        </h2>

        {logs.length === 0 ? (
          <p className="text-zinc-400">
            ยังไม่มีประวัติการเทรน
          </p>
        ) : (
          <div className="space-y-2">
            {logs.map((log, index) => (
              <div
                key={index}
                className="bg-zinc-800 p-3 rounded"
              >
                <div>{log.customerName}</div>
                <div className="text-sm text-zinc-400">
                  {log.date}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}