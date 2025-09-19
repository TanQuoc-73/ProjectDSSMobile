"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-950 text-gray-100">
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">
          DSS – Hệ Hỗ Trợ Quyết Định Phát Triển Ứng Dụng Di Động
        </h1>
        <p className="max-w-2xl text-lg text-gray-400 mb-8">
          Nền tảng hỗ trợ các nhà phát triển, quản lý và startup lựa chọn công
          nghệ phát triển app di động tối ưu dựa trên mô hình AHP.
        </p>
        <div className="flex gap-4">
          <Link href="/sessions">
            <Button>Tạo phiên phân tích</Button>
          </Link>
          <Link href="/about">
            <Button variant="secondary">Tìm hiểu thêm</Button>
          </Link>
        </div>
      </main>
      <footer className="p-4 text-center text-gray-500 border-t border-gray-800">
        © {new Date().getFullYear()} DSS Project
      </footer>
    </div>
  )
}
