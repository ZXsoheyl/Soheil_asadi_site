export const metadata = {
  title: "Soheil Asadi | سهیل اسدی",
  description: "مهندس نرم‌افزار، طراحی وب، هوش مصنوعی، قیمت لحظه‌ای طلا و ارز"
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
