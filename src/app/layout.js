import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "./feature/Header/Header";
import Footer from "./feature/footer/Footer";
import CartSheet from "./feature/cart/component/CartSheet";
import ProfileCard from "./feature/footer/ProfileCard";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["opsz", "wdth"],
});



export const metadata = {
  title: "Amble",
  description: "Online sneaker shop",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <CartSheet />
        {children}
        <Footer />
        <ProfileCard />
      </body>
    </html>
  );
}
