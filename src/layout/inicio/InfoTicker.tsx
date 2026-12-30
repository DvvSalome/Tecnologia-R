import { FiTruck, FiShield, FiMessageCircle, FiMapPin } from "react-icons/fi";

const items = [
  { icon: FiTruck, text: "Envíos a todo Colombia" },
  { icon: FiShield, text: "Productos nuevos con garantía" },
  { icon: FiMessageCircle, text: "Asesoría personalizada" },
  { icon: FiMapPin, text: "Centro Comercial Carrusel, Medellín" },
];

/** Franja que se desplaza con los datos clave de la tienda. Se pausa al pasar el mouse. */
const InfoTicker = () => {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-2 px-6 sm:px-10 whitespace-nowrap">
          <Icon className="w-4 h-4 text-primary-500 dark:text-primary-400" aria-hidden />
          <span className="text-xs sm:text-sm font-semibold text-surface-700 dark:text-surface-200">{text}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="info-ticker mx-3 sm:mx-4 mb-6 sm:mb-8 flex justify-center">
      <div className="w-full max-w-6xl overflow-hidden py-3 border-y border-surface-200 dark:border-surface-700/60">
        <div className="info-ticker-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
};

export default InfoTicker;
