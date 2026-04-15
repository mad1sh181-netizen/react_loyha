import { useState, useEffect } from "react";
import type { Talaba, TalabaFormMalumot, FormXatolar } from "../types";

interface TalabaFormProps {
  tahrirlashTalaba: Talaba | null;

  qoshish: (malumot: Omit<Talaba, "id">) => void;

  tahrirlash: (id: number, malumot: Omit<Talaba, "id">) => void;

  bekorQilish: () => void;
}

const boshlangichForm: TalabaFormMalumot = {
  ism: "",
  familiya: "",
  yosh: "",
  guruh: "",
  baho: "",
};

const TalabaForm: React.FC<TalabaFormProps> = ({
  tahrirlashTalaba,
  qoshish,
  tahrirlash,
  bekorQilish,
}) => {
  const [form, setForm] = useState<TalabaFormMalumot>(boshlangichForm);
  const [xatolar, setXatolar] = useState<FormXatolar>({});

  useEffect(() => {
    if (tahrirlashTalaba) {
      setForm({
        ism: tahrirlashTalaba.ism,
        familiya: tahrirlashTalaba.familiya,
        yosh: String(tahrirlashTalaba.yosh),
        guruh: tahrirlashTalaba.guruh,
        baho: String(tahrirlashTalaba.baho),
      });
    } else {
      setForm(boshlangichForm);
    }
  }, [tahrirlashTalaba]);

  const ozgartirish =
    (key: keyof TalabaFormMalumot) =>
    (event: React.ChangeEvent<HTMLInputElement>): void => {
      setForm({ ...form, [key]: event.target.value });

      if (xatolar[key]) {
        setXatolar({ ...xatolar, [key]: undefined });
      }
    };

  const tekshir = (): boolean => {
    const yangiXatolar: FormXatolar = {};

    if (!form.ism.trim()) yangiXatolar.ism = "Ism kiritilishi shart";
    if (!form.familiya.trim()) yangiXatolar.familiya = "Familiya kiritilishi shart";

    const yosh = Number(form.yosh);
    if (!form.yosh || isNaN(yosh) || yosh < 16 || yosh > 60) {
      yangiXatolar.yosh = "Yosh 16 dan 60 gacha bo'lishi kerak";
    }

    if (!form.guruh.trim()) yangiXatolar.guruh = "Guruh kiritilishi shart";

    const baho = Number(form.baho);
    if (!form.baho || isNaN(baho) || baho < 1 || baho > 5) {
      yangiXatolar.baho = "Baho 1 dan 5 gacha bo'lishi kerak";
    }

    setXatolar(yangiXatolar);
    return Object.keys(yangiXatolar).length === 0;
  };

  const yuborish = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!tekshir()) return;

    const malumot: Omit<Talaba, "id"> = {
      ism: form.ism.trim(),
      familiya: form.familiya.trim(),
      yosh: Number(form.yosh),
      guruh: form.guruh.trim(),
      baho: Number(form.baho),
      aktiv: true,
    };

    if (tahrirlashTalaba) {
      tahrirlash(tahrirlashTalaba.id, malumot);
    } else {
      qoshish(malumot);
    }

    setForm(boshlangichForm);
  };

  const sarlavha = tahrirlashTalaba
    ? "✏️ Talabani tahrirlash"
    : "➕ Yangi talaba qo'shish";

  return (
    <div className="form-konteyner">
      <h2>{sarlavha}</h2>

      <form onSubmit={yuborish}>
        <div>
          <input value={form.ism} onChange={ozgartirish("ism")} placeholder="Ism" />
          {xatolar.ism && <p>{xatolar.ism}</p>}
        </div>

        <div>
          <input value={form.familiya} onChange={ozgartirish("familiya")} placeholder="Familiya" />
          {xatolar.familiya && <p>{xatolar.familiya}</p>}
        </div>

        <div>
          <input value={form.yosh} onChange={ozgartirish("yosh")} placeholder="Yosh" />
          {xatolar.yosh && <p>{xatolar.yosh}</p>}
        </div>

        <div>
          <input value={form.guruh} onChange={ozgartirish("guruh")} placeholder="Guruh" />
          {xatolar.guruh && <p>{xatolar.guruh}</p>}
        </div>

        <div>
          <input value={form.baho} onChange={ozgartirish("baho")} placeholder="Baho" />
          {xatolar.baho && <p>{xatolar.baho}</p>}
        </div>

        <button type="submit">
          {tahrirlashTalaba ? "Saqlash" : "Qo'shish"}
        </button>

        <button type="button" onClick={bekorQilish}>
          Bekor qilish
        </button>
      </form>
    </div>
  );
};

export default TalabaForm;