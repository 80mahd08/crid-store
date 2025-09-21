import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Crid Store</h1>
      <nav className="nav">
        <ul className="nav-list">
          <li className="nav-item">
            <Link href={"/"}>home</Link>
          </li>
          <li className="nav-item">
            <Link href={"/images"}>images</Link>
          </li>
        </ul>
      </nav>
      <div className="user-btn">
        <UserButton />
      </div>
    </header>
  );
}
