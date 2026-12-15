import { GoPencil } from "react-icons/go";

type QuoteCardProps = {
  image: string;
  name: string;
  area: string;
  quote: string;
  onEdit?: () => void;
};

export default function QuoteCard({
  image,
  name,
  area,
  quote,
  onEdit,
}: QuoteCardProps) {
  return (
    <div className="flex flex-col gap-0 w-[78vw] xs:w-[320px] sm:w-[400px] max-w-[400px]">
      <div className="bg-gray-200 h-[150px] sm:h-[200px] flex justify-center items-center font-bold text-base sm:text-2xl rounded-t-2xl px-4 text-center">
        <p>{quote}</p>
      </div>
      <div className="bg-blue-950 flex flex-row gap-3 sm:gap-4 p-3 sm:p-4 rounded-b-2xl">
        <img src={image} className="h-14 sm:h-20 w-auto" />
        <div className="flex flex-col text-white">
          <p className="text-base sm:text-lg">{name}</p>
          <p className="text-sm sm:text-base">{area}</p>
        </div>
        {onEdit && (
          <button
            type="button"
            aria-label="Editar depoimento"
            onClick={onEdit}
            className="ml-auto self-end text-white hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white 
            transition hover:-translate-y-1" >
            <GoPencil size={20} />
          </button>
        )}
      </div>
    </div>
  );
}