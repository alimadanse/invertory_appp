"use client";

import { AlertTriangle, CheckCircle } from "lucide-react";
import { MaterialUsage } from "@/store/production-store";
import { cn, formatNumber } from "@/lib/utils";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

type Props = {
  materials: MaterialUsage[];
  onChangeAmount: (id: string, value: number) => void;
};

export function MaterialsTable({ materials, onChangeAmount }: Props) {
  if (!materials.length) {
    return (
      <div className="rounded-lg border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
        هنوز ماده‌ای محاسبه نشده است.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {materials.map((mat) => {
        const projected = (mat.current_stock ?? 0) - mat.final;
        const belowMin =
          typeof mat.min_stock === "number" && projected < mat.min_stock;
        const negative = projected < 0;

        return (
          <div
            key={mat.id}
            className="flex flex-col gap-3 rounded-xl border p-3 shadow-sm md:flex-row md:items-center md:gap-4"
          >
            <div className="flex-1">
              <p className="text-sm font-semibold">{mat.name}</p>
              <p className="text-xs text-muted-foreground">
                موجودی فعلی: {mat.current_stock ?? "—"} {mat.unit} • حداقل:{" "}
                {mat.min_stock ?? "—"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                پیشنهاد مصرف {formatNumber(mat.suggested)} {mat.unit}
                {mat.sourceProducts.length
                  ? ` • از ${mat.sourceProducts.length} محصول`
                  : ""}
              </p>
              {mat.isExtra && (
                <Badge variant="secondary" className="mt-1">
                  اضافه‌شده توسط کاربر
                </Badge>
              )}
            </div>
            <div className="flex w-full flex-col items-stretch gap-2 md:w-80">
              <label className="text-xs font-medium text-muted-foreground">
                میزان نهایی
              </label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={0}
                  value={mat.final}
                  onChange={(e) =>
                    onChangeAmount(
                      mat.id,
                      Number(e.target.value) >= 0
                        ? Number(e.target.value)
                        : mat.final
                    )
                  }
                />
                <span className="text-sm text-muted-foreground">
                  {mat.unit}
                </span>
              </div>
              <div
                className={cn(
                  "flex items-center gap-2 text-xs",
                  negative || belowMin ? "text-destructive" : "text-emerald-600"
                )}
              >
                {negative || belowMin ? (
                  <AlertTriangle className="h-4 w-4" />
                ) : (
                  <CheckCircle className="h-4 w-4" />
                )}
                <span>
                  موجودی پس از مصرف: {formatNumber(projected)} {mat.unit}
                </span>
                {belowMin && <Badge variant="destructive">کمتر از حداقل</Badge>}
                {negative && (
                  <Badge variant="destructive" className="bg-red-100 text-red-800">
                    منفی
                  </Badge>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
