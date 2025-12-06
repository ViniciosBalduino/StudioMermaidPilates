import { useState } from "react";

export default function Contato() {
  const [form, setForm] = useState({
    nome: "",
    sobrenome: "",
    objetivo: "",
    plano: "",
    modalidade: "",
    telefone: "",
    mensagem: "",
    localizacao: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const localizacao = "https://maps.app.goo.gl/CRqH56EFfdVwvhKu7";
    const texto = `
Olá, gostaria de agendar uma aula.

Nome: ${form.nome} ${form.sobrenome}
Objetivo: ${form.objetivo}
Telefone: ${form.telefone}
Plano: ${form.plano}
Modalidade: ${form.modalidade}

Mensagem:${form.mensagem}
Localizacao: ${localizacao} \n▲ clique aqui e será direcionada para o mapa.
`;

    const mensagem = encodeURIComponent(texto);
    window.open(`https://wa.me/5534992649953?text=${mensagem}`, "_blank");
  }

  return (
    <div className="overflow-hidden pt-0 pb-24 sm:pt-0 sm:pb-32">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Entre em contato
        </h2>
        <p className="mt-2 text-lg text-white/90">
          Preencha o formulário para agendar sua aula.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-16 max-w-xl rounded-2xl bg-white/10 p-8 shadow-lg backdrop-blur sm:mt-20"
      >
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          {/* Nome */}
          <div>
            <label className="block text-sm font-semibold text-white">
              Nome
            </label>
            <div className="mt-2.5">
              <input
                name="nome"
                onChange={handleChange}
                className="block w-full rounded-lg bg-white/20 px-4 py-2 text-white placeholder-white/80 outline-none ring-1 ring-white/30 focus:ring-2 focus:ring-white"
                placeholder="Seu nome"
                required
              />
            </div>
          </div>

          {/* Sobrenome */}
          <div>
            <label className="block text-sm font-semibold text-white">
              Sobrenome
            </label>
            <div className="mt-2.5">
              <input
                name="sobrenome"
                onChange={handleChange}
                className="block w-full rounded-lg bg-white/20 px-4 py-2 text-white placeholder-white/80 outline-none ring-1 ring-white/30 focus:ring-2 focus:ring-white"
                placeholder="Seu sobrenome"
                required
              />
            </div>
          </div>

          {/* Objetivo */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-white">
              Objetivo
            </label>
            <div className="mt-2.5">
              <input
                name="objetivo"
                onChange={handleChange}
                placeholder="Ex: Emagrecimento, Performance, Reabilitação"
                className="block w-full rounded-lg bg-white/20 px-4 py-2 text-white placeholder-white/80 outline-none ring-1 ring-white/30 focus:ring-2 focus:ring-white"
                required
              />
            </div>
          </div>

          {/* Telefone */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-white">
              Telefone
            </label>

            <div className="mt-2.5 flex rounded-lg bg-white/20 ring-1 ring-white/30 focus-within:ring-2 focus-within:ring-white">
              <div className="grid shrink-0 grid-cols-1"></div>

              <input
                name="telefone"
                onChange={handleChange}
                placeholder="(11) 99999-9999"
                className="block w-full bg-transparent px-3 py-2 text-white placeholder-white/80 outline-none"
                required
              />
            </div>
          </div>

          {/* Plano */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-white">
              Plano
            </label>

            <div className="mt-2.5 flex rounded-lg bg-white/20 ring-1 ring-white/30 focus-within:ring-2 focus-within:ring-white">
              <div className="grid shrink-0 grid-cols-1">
                <select
                  name="plano"
                  value={form.plano}
                  onChange={handleChange}
                  className="block w-full bg-transparent appearance-none px-3 py-2 text-white placeholder-white/80 outline-none"
                  required
                >
                  <option
                    value=""
                    disabled
                    className="bg-violet-500 text-white"
                  >
                    Selecione um plano
                  </option>

                  <option
                    value="1x por semana - R$ 130,90"
                    className="bg-violet-500 text-white"
                  >
                    1x por semana - R$ 130,90
                  </option>

                  <option
                    value="2x por semana - R$ 229,90"
                    className="bg-violet-500 text-white"
                  >
                    2x por semana - R$ 229,90
                  </option>

                  <option
                    value="3x por semana - R$ 295,90"
                    className="bg-violet-500 text-white"
                  >
                    3x por semana - R$ 295,90
                  </option>

                  <option
                    value="4x por semana - R$ 394,90"
                    className="bg-violet-500 text-white"
                  >
                    4x por semana - R$ 394,90
                  </option>

                  <option
                    value="5x por semana - R$ 456,90"
                    className="bg-violet-500 text-white"
                  >
                    5x por semana - R$ 456,90
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Modalidade */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-white">
              Modalidade
            </label>

            <div className="mt-2.5 flex rounded-lg bg-white/20 ring-1 ring-white/30 focus-within:ring-2 focus-within:ring-white">
              <div className="grid shrink-0 grid-cols-1">
                <select
                  name="modalidade"
                  value={form.modalidade}
                  onChange={handleChange}
                  className="block w-full bg-transparent appearance-none px-3 py-2 text-white placeholder-white/80 outline-none"
                  required
                >
                  <option
                    value=""
                    disabled
                    className="bg-violet-500 text-white"
                  >
                    Selecione a modalidade
                  </option>

                  <option
                    value="Pilates solo"
                    className="bg-violet-500 text-white"
                  >
                    Pilates solo
                  </option>

                  <option
                    value="Pilates nos aparelhos"
                    className="bg-violet-500 text-white"
                  >
                    Pilates nos aparelhos
                  </option>

                  <option
                    value="Pilates para idosos"
                    className="bg-violet-500 text-white"
                  >
                    Pilates para idosos
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Mensagem */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-white">
              Mensagem
            </label>
            <div className="mt-2.5">
              <textarea
                name="mensagem"
                rows={4}
                onChange={handleChange}
                className="block w-full rounded-lg bg-white/20 px-4 py-2 text-white placeholder-white/80 outline-none ring-1 ring-white/30 focus:ring-2 focus:ring-white"
                placeholder="Escreva sua mensagem..."
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <button
            type="submit"
            className="block w-full rounded-lg bg-pink-500 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-pink-400"
          >
            Enviar pelo WhatsApp
          </button>
        </div>
      </form>
    </div>
  );
}
