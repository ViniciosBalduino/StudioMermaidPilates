import {
  HeartIcon,
  AcademicCapIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    name: "Atendimento Personalizado",
    description:
      "Cada aluno recebe atenção individual, respeitando seus limites, objetivos e necessidades específicas.",
    icon: UserGroupIcon,
  },
  {
    name: "Profissional Qualificado",
    description:
      "Instrutora formada, com experiência em reabilitação, fortalecimento muscular e qualidade de vida.",
    icon: AcademicCapIcon,
  },
  {
    name: "Saúde e Bem-estar",
    description:
      "O foco vai além da estética: melhorar mobilidade, reduzir dores e promover mais qualidade de vida.",
    icon: HeartIcon,
  },
];

export default function Sobre() {
  return (
    <div className="overflow-hidden pt-0 pb-24 sm:pt-0 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 ">
        {/*<div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">*/}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-2">
          {/* TEXTO */}
          <div className="lg:pt-4 lg:pr-8">
            <div className="lg:max-w-xl">
              <p className="mt-0 text-5xl font-bold tracking-tight text-white sm:text-6xl">
                Profissional que transforma vidas
              </p>

              <p className="mt-6 text-xl text-gray-100 leading-relaxed">
                O Studio Mermaid Pilates nasceu com o propósito de oferecer mais
                saúde, equilíbrio e qualidade de vida através do movimento.
                Aqui, cada aluno é atendido de forma individualizada,
                respeitando seus limites e objetivos.
              </p>

              <dl className="mt-10 max-w-xl space-y-8 text-base text-gray-100 lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline font-semibold text-white">
                      <feature.icon
                        aria-hidden="true"
                        className="absolute top-1 left-1 size-5 text-fuchsia-800"
                      />
                      {feature.name}
                    </dt>{" "}
                    <dd className="inline font-semibold">
                      {feature.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* IMAGEM DO PROFISSIONAL OU DO STUDIO */}
          <img
            alt="Profissional do Studio Mermaid Pilates"
            src="./profissional.jpg"
            className="w-full max-w-md h-[720px] object-cover rounded-3xl shadow-2xl ring-1 ring-gray-900/10 mx-auto"
          />
        </div>
        {/* BLOCO DE LOCALIZAÇÃO */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* MAPA */}
          <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-900/10">
            <iframe
              src="https://www.google.com/maps?q=Av%20Fernando%20Costa,%20290%20Uberaba&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            ></iframe>
          </div>
          {/* TEXTO */}
          <div>
            <h3 className="text-3xl font-semibold text-white mb-4">
              Onde estamos localizados
            </h3>

            <p className="text-lg font-semibold text-gray-100 leading-relaxed">
              O Studio Mermaid Pilates está localizado em uma região de fácil
              acesso, proporcionando conforto, segurança e comodidade para
              nossos alunos. Nosso espaço foi pensado para oferecer um ambiente
              acolhedor, moderno e totalmente preparado para a sua evolução no
              Pilates.
            </p>

            <p className="mt-4 text-lg text-gray-100">
              📍 Endereço:
              <span className="font-semibold">
                {" "}
                Avenida Fernando Costa, 290 – São Benedito, Uberaba – MG
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
