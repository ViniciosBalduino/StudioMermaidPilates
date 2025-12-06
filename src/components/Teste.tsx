"use client";

import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

import AgendarAula from "./AgendarAula";
import Modalidades from "./Modalidades";
import Sobre from "./Sobre";

const navigation = [
  { name: "Início", key: "home" },
  { name: "Modalidades", key: "modalidades" },
  { name: "Mais sobre o Studio", key: "sobre" },
  { name: "Agende sua aula", key: "agendar" },
];

export default function Example() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  return (
    <div className="bg-gradient-to-b from-violet-500 to-fuchsia-500">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          aria-label="Global"
          className="flex items-center justify-between p-6 lg:px-8"
        >
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Mermaid Pilates</span>
              <img alt="" src="./logo-branca.jpeg" className="h-20 w-auto" />
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12 lg:justify-center">
            {navigation.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveSection(item.key)}
                className="text-sm font-semibold text-white hover:text-fuchsia-800"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end"></div>
        </nav>
        <Dialog
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
          className="lg:hidden"
        >
          <div className="fixed inset-0 z-50 " />
          <DialogPanel className="bg-violet-500 fixed inset-y-0 right-0 z-50 w-full overflow-y-auto  p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
                <img alt="" src="./logo-branca.jpeg" className="h-8 w-auto" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-white"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <button
                      key={item.key}
                      onClick={() => {
                        setActiveSection(item.key);
                        setMobileMenuOpen(false);
                      }}
                      className="-mx-3 block w-full text-left rounded-lg px-3 py-2 text-base font-semibold text-white hover:bg-fuchsia-800"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>

      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
          />
        </div>
        <div className="mx-auto w-full max-w-6xl px-6 lg:px-10 py-24 sm:py-32 lg:py-36">
          {activeSection === "home" && (
            <>
              <div className="mb-8 sm:flex sm:justify-center text-lg font-medium text-pretty text-white sm:text-xl/8">
                Fortaleça seu corpo, transforme sua vida.
              </div>

              <div className="text-center">
                <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
                  Studio Mermaid Pilates
                </h1>

                <p className="mt-8 text-lg font-medium text-pretty text-white sm:text-xl/8">
                  Fortalecer seu corpo vai muito além da estética — é sobre
                  ganhar confiança, recuperar movimentos, aliviar dores e
                  conquistar mais qualidade de vida.
                </p>

                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <button
                    onClick={() => setActiveSection("agendar")}
                    className="rounded-md bg-fuchsia-800 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-fuchsia-800"
                  >
                    Agendar aula
                  </button>

                  <button
                    onClick={() => setActiveSection("sobre")}
                    className="text-sm font-semibold text-white"
                  >
                    Conheça melhor →
                  </button>
                </div>
              </div>
            </>
          )}

          {activeSection === "modalidades" && <Modalidades />}

          {activeSection === "sobre" && <Sobre />}

          {activeSection === "agendar" && <AgendarAula />}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
          />
        </div>
      </div>
      <a
        href="https://wa.me/5534992649953"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:scale-110 transition-transform duration-300"
        aria-label="WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="white"
          className="w-7 h-7"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.97.54 3.87 1.57 5.52L2 22l4.74-1.24a9.86 9.86 0 0 0 5.3 1.53h.01c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 17.96a8.02 8.02 0 0 1-4.09-1.13l-.29-.17-2.81.74.75-2.73-.19-.28a7.97 7.97 0 1 1 6.63 3.57Zm4.41-6.02c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.1-.1.24-.26.36-.38.12-.12.16-.2.24-.34.08-.14.04-.26-.02-.38-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.43-.14-.01-.3-.01-.46-.01-.16 0-.38.06-.58.26-.2.2-.76.74-.76 1.8 0 1.06.78 2.08.9 2.22.12.14 1.53 2.34 3.72 3.28.52.22.92.35 1.23.45.52.17 1 .15 1.38.09.42-.06 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </a>
    </div>
  );
}
