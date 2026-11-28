// src/app/aviso-de-privacidad/page.tsx
import type { Metadata } from "next";
import Image from "next/image";

import { contactEmail } from "@/components/layout/footer-links";

const RESPONSABLE = {
  nombre: "Alfabética Ediciones",
  domicilio:
    "Calle Obelisco 98, Col. Jacarandas, C.P. 45160, Zapopan, Jalisco, México",
  correo: contactEmail,
};

const ULTIMA_ACTUALIZACION = "27 de noviembre de 2026";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description:
    "Conoce cómo Alfabética Ediciones trata tus datos personales, el uso de cookies en este sitio y cómo ejercer tus derechos.",
  alternates: { canonical: "/aviso-de-privacidad" },
};

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-4 border-l-2 border-alf-tangerine pl-5 lg:pl-8">
      <h2 className="font-heading text-2xl font-normal tracking-wider text-alf-eerie-black lg:text-3xl">
        {title}
      </h2>
      <div className="flex flex-col gap-3 text-sm leading-relaxed text-alf-eerie-black lg:text-base">
        {children}
      </div>
    </section>
  );
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2 pl-5 marker:text-alf-tangerine list-disc">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function AvisoDePrivacidadPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-alf-near-white px-6 py-16 lg:py-32">
        <Image
          src="/svg/quote/hero/shape-left-quote-hero.svg"
          alt=""
          aria-hidden
          width={325}
          height={325}
          className="pointer-events-none absolute left-0 top-10 z-0 hidden w-56 -translate-x-1/2 lg:block xl:w-80"
        />
        <Image
          src="/svg/quote/hero/shape-right-quote-hero.svg"
          alt=""
          aria-hidden
          width={322}
          height={322}
          className="pointer-events-none absolute right-0 top-1/2 z-0 hidden w-60 -translate-y-1/4 translate-x-1/3 lg:block xl:w-80"
        />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
          <h1 className="font-heading text-4xl leading-tight text-alf-eerie-black lg:text-5xl xl:text-6xl">
            Aviso de{" "}
            <span className="relative inline-block font-semibold">
              privacidad
              <Image
                src="/svg/brand/underline-head.svg"
                alt=""
                aria-hidden="true"
                width={306}
                height={11}
                className="absolute -bottom-2 left-0 h-auto w-full max-w-none"
              />
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-relaxed text-alf-eerie-black lg:mt-10 lg:text-base">
            En Alfabética cuidamos la información que nos confías. Aquí te
            explicamos qué datos recabamos, para qué los usamos y cómo puedes
            ejercer tus derechos sobre ellos.
          </p>

          <p className="mt-4 text-xs tracking-widest text-alf-tangerine uppercase">
            Última actualización: {ULTIMA_ACTUALIZACION}
          </p>
        </div>
      </section>

      {/* Franja */}
      <section className="bg-alf-tan-sun/80 px-6 py-8">
        <p className="mx-auto max-w-7xl text-center font-heading text-xl font-normal leading-snug tracking-wider text-alf-eerie-black lg:text-2xl xl:text-3xl">
          Tus datos se usan solo para atender tu proyecto editorial.
        </p>
      </section>

      {/* Contenido */}
      <article className="bg-alf-crema px-6 py-14 lg:py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-10">
          <Section title="¿Quién es responsable de tus datos?">
            <p>
              <strong>{RESPONSABLE.nombre}</strong> (&ldquo;Alfabética&rdquo;), con
              domicilio en {RESPONSABLE.domicilio}, es responsable del
              tratamiento de los datos personales que nos proporcionas a través
              de este sitio y de nuestros canales de contacto, conforme a la Ley
              Federal de Protección de Datos Personales en Posesión de los
              Particulares.
            </p>
          </Section>

          <Section title="¿Cómo puedes contactarnos?">
            <p>
              Para cualquier duda sobre este aviso o sobre el tratamiento de tus
              datos, escríbenos a{" "}
              <a
                href={`mailto:${RESPONSABLE.correo}`}
                className="font-semibold text-alf-tangerine underline"
              >
                {RESPONSABLE.correo}
              </a>
              .
            </p>
          </Section>

          <Section title="¿Qué datos recabamos?">
            <p>Recabamos datos de forma directa cuando tú nos los proporcionas:</p>
            <List
              items={[
                "Al solicitar una cotización: nombre o empresa, correo electrónico, teléfono, ciudad y la información de tu proyecto editorial que decidas compartir.",
                "Al agendar una llamada: nombre y correo electrónico, a través de nuestra herramienta de agenda.",
                "Al escribirnos por correo o redes sociales: los datos que incluyas en tu mensaje.",
              ]}
            />
            <p>
              También se recaban de forma automática datos técnicos y de uso del
              sitio (consulta la sección de cookies). No solicitamos datos
              personales sensibles.
            </p>
          </Section>

          <Section title="¿Para qué usamos tus datos?">
            <p>Finalidades necesarias para atenderte:</p>
            <List
              items={[
                "Elaborar y enviarte la cotización o propuesta que solicitas.",
                "Contactarte por correo o teléfono para aclarar detalles de tu proyecto.",
                "Agendar y dar seguimiento a llamadas o reuniones.",
                "Cumplir con las obligaciones derivadas de los servicios que contrates.",
              ]}
            />
            <p>Finalidades secundarias:</p>
            <List
              items={[
                "Evaluar la calidad de nuestro servicio.",
                "Medir el uso del sitio de forma agregada para mejorar su contenido y diseño.",
              ]}
            />
            <p>
              Puedes oponerte a las finalidades secundarias en cualquier momento
              sin que esto afecte la atención de tu solicitud.
            </p>
          </Section>

          <Section title="Uso de cookies y tecnologías similares">
            <p>
              Las cookies son pequeños archivos que el sitio guarda en tu
              navegador. Junto con otras tecnologías similares, como etiquetas o
              píxeles, nos permiten recordar tus preferencias y entender de forma
              general cómo se usa el sitio.
            </p>
            <p>A través de ellas se puede obtener información como:</p>
            <List
              items={[
                "Tipo de navegador, sistema operativo y dispositivo.",
                "Páginas consultadas, tiempo de navegación y enlaces seguidos.",
                "Origen de la visita y ubicación aproximada (ciudad o región).",
                "Dirección IP.",
              ]}
            />
            <p>
              Usamos esta información de forma agregada y únicamente para medir el
              uso del sitio y mejorar su contenido y diseño; no la utilizamos con
              fines publicitarios. Algunas de estas herramientas son operadas por
              proveedores de servicios de analítica.
            </p>
            <p>
              Puedes aceptar o rechazar las cookies de análisis desde el aviso que
              aparece en tu primera visita. También puedes deshabilitarlas o
              eliminarlas en cualquier momento desde la configuración de tu
              navegador; al borrar los datos del sitio, el aviso volverá a
              mostrarse.
            </p>
          </Section>

          <Section title="Seguridad y confidencialidad">
            <p>
              La información que envías a través del sitio viaja cifrada (HTTPS) y
              el acceso a ella se limita al personal que la necesita para
              atenderte. Aplicamos medidas administrativas, técnicas y físicas para
              protegerla.
            </p>
            <p>
              Aun así, ninguna transmisión por internet es 100% infalible; si
              llegara a ocurrir una vulneración que afecte tus derechos, te lo
              informaremos.
            </p>
          </Section>

          <Section title="¿Con quién compartimos tus datos?">
            <p>
              Para operar el sitio nos apoyamos en proveedores que tratan datos
              únicamente por nuestra cuenta y para prestarnos sus servicios, como
              alojamiento y seguridad del sitio, envío de correos, agenda de
              llamadas y analítica web. Estos proveedores están obligados a
              proteger tu información y no pueden usarla para fines propios.
            </p>
            <p>
              No vendemos tus datos ni los transferimos a terceros para fines
              propios de ellos sin tu consentimiento, salvo cuando lo requiera una
              autoridad competente conforme a la ley.
            </p>
          </Section>

          <Section title="¿Cómo ejercer tus derechos ARCO?">
            <p>
              Tienes derecho a acceder a tus datos, rectificarlos, cancelarlos u
              oponerte a su tratamiento, así como a revocar tu consentimiento o
              limitar su uso. Para hacerlo, envía un correo a{" "}
              <a
                href={`mailto:${RESPONSABLE.correo}`}
                className="font-semibold text-alf-tangerine underline"
              >
                {RESPONSABLE.correo}
              </a>{" "}
              con:
            </p>
            <List
              items={[
                "Tu nombre y un medio para responderte.",
                "Una descripción clara de lo que solicitas.",
                "Cualquier documento que ayude a ubicar tus datos.",
              ]}
            />
            <p>Te responderemos en los plazos que establece la ley.</p>
          </Section>

          <Section title="Menores de edad">
            <p>
              Este sitio no está dirigido a menores de edad. Si eres menor y
              quieres solicitar una cotización, pide a tu madre, padre o tutor que
              lo haga por ti.
            </p>
          </Section>

          <Section title="Cambios a este aviso">
            <p>
              Podemos actualizar este aviso de privacidad. Cualquier cambio se
              publicará en esta misma página, indicando la fecha de la última
              actualización.
            </p>
          </Section>

          <Section title="Aceptación">
            <p>
              Al usar este sitio y proporcionarnos tus datos, reconoces haber leído
              este aviso. Si no estás de acuerdo con él, te pedimos no enviarnos
              información personal a través del sitio.
            </p>
          </Section>
        </div>
      </article>
    </>
  );
}
