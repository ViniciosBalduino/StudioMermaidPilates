import modalidades from "../data/modalidades.json";

type Modalidade = {
  nome: string;
  descricao: string;
  imagem: string;
};

export default function Modalidades() {
  return (
    <div className="overflow-hidden pt-0 pb-24 sm:pt-0 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* TÍTULO */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Nossas Modalidades
          </h2>
          <p className="mt-6 font-semibold text-lg text-white/90">
            Conheça as modalidades oferecidas pelo Studio Mermaid Pilates e
            encontre aquela que melhor se adapta aos seus objetivos.
          </p>
        </div>

        {/* MODALIDADES */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {(modalidades as Modalidade[]).map((modalidade) => (
            <li
              key={modalidade.nome}
              className="bg-white/85 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl ring-1 ring-white/40"
            >
              {/* IMAGEM */}
              <img
                src={modalidade.imagem}
                alt={modalidade.nome}
                className="w-full h-52 object-cover"
              />

              {/* CONTEÚDO */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  {modalidade.nome}
                </h3>

                <p className="mt-4 font-semibold text-gray-700 leading-relaxed">
                  {modalidade.descricao}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
