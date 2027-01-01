import { FilterCategory } from "@/config/filter-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Checkbox } from "../ui/checkbox";

type Props = {
  data: FilterCategory[];
  selected: string[];
  onToggle: (value: string, checked: boolean) => void;
};

export default function AccordionCategory({ data, selected, onToggle }: Props) {
  return (
    <Accordion
      multiple
      defaultValue={data.map((category) => category.value)}
      className="w-full"
    >
      {data.map((category) => (
        <AccordionItem key={category.value} value={category.value}>
          <AccordionTrigger className="text-sm leading-5 font-semibold uppercase text-slate-900 hover:no-underline">
            {category.title}
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 pt-2 pb-6">
            {category.options.map((option) => {
              const checked = selected.includes(option.value);

              return (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-4"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(next) =>
                      onToggle(option.value, next === true)
                    }
                    className="size-5 data-checked:border-blue-800 data-checked:bg-blue-800"
                  />
                  <span
                    className={`flex-1 text-sm leading-5 ${
                      checked ? "text-blue-800" : "text-slate-700"
                    }`}
                  >
                    {option.label}
                  </span>
                  <span className="rounded-full bg-slate-300 px-3 py-1 text-xs text-slate-600">
                    {option.count}
                  </span>
                </label>
              );
            })}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
