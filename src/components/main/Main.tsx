import React, { useEffect, useState } from "react";

type Errors = {
  name: string;
  address: string;
  status: string;
};

type Storage = {
  id: number;
  name: string;
  address: string;
  status: string;
};

export default function Main() {
  const [errors, setErrors] = useState<Errors>({
    name: "",
    address: "",
    status: "",
  });

  const [formData, setFormData] = useState<Storage>({
    id: -1,
    name: "",
    address: "",
    status: "",
  });

  const [storages, setStorages] = useState<Storage[]>(
    JSON.parse(localStorage.getItem("storages") || "[]")
  );

  const [editingId, setEditingId] = useState<number>(-1);
  const [page, setPage] = useState<number>(1);

  const itemsPerPage = 3;
  const totalPages = Math.ceil(storages.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage - 1;

  useEffect(() => {
    localStorage.setItem("storages", JSON.stringify(storages));
  }, [storages]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { value, name } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.name === "") {
      setErrors({ ...errors, name: "Vui lòng nhập tên kho!" });
      return;
    }
    if (formData.address === "") {
      setErrors({ ...errors, address: "Vui lòng nhập địa chỉ!" });
      return;
    }
    if (formData.status === "") {
      setErrors({ ...errors, status: "Vui lòng chọn trạng thái!" });
      return;
    }

    if (editingId === -1) {
      setStorages([
        ...storages,
        {
          id: storages.length === 0 ? 1 : storages[storages.length - 1].id + 1,
          name: formData.name,
          address: formData.address,
          status: formData.status,
        },
      ]);
    } else {
      const updatedList = storages.map((item) =>
        item.id === editingId
          ? { ...item, name: formData.name, address: formData.address, status: formData.status }
          : item
      );
      setStorages(updatedList);
      setEditingId(-1);
    }

    setFormData({ id: -1, name: "", address: "", status: "" });
  };

  const handleDelete = (id: number) => {
    if (confirm("Bạn có chắc chắn muốn xóa kho này?")) {
      const updatedList = storages.filter((item) => item.id !== id);
      setStorages(updatedList);
      setPage(1);
    }
  };

  const handleEdit = (id: number) => {
    const target = storages.find((item) => item.id === id);
    setFormData(target!);
    setEditingId(id);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const nextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const goToPage = (newPage: number) => {
    setPage(newPage);
  };

  const renderPagination = (totalPages: number) => {
    const list: React.ReactElement[] = [];
    for (let i = 0; i < totalPages; i++) {
      list.push(
        <div
          key={i}
          onClick={() => goToPage(i + 1)}
          className={
            i + 1 === page
              ? "w-[40px] h-[40px] flex justify-center items-center border border-blue-500 rounded-lg"
              : "w-[40px] h-[40px] flex justify-center items-center"
          }
        >
          {i + 1}
        </div>
      );
    }
    return list;
  };

  return (
    // JSX giữ nguyên, chỉ thay tên biến tương ứng
  );
}
