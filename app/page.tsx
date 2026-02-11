"use client";
import Image from "next/image";



import { FileUpload } from "@/components/FileUpload";
import { WalletConnection } from "@/components/WalletConnection";

export default function Home() {
  return (
    <div>
      <header>
        <div>
          <h1>Shelby File Upload</h1>
          <WalletConnection />
        </div>
      </header>
      <main>
        <FileUpload />
      </main>
    </div>
  );
}
