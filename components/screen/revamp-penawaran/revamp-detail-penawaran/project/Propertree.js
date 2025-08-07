import CardProjectPenawaran from "@/libs/components/card/CardProjectPenawaran";

const SectionCardPropertree = ({
  title,
  tempat,
  type,
  percent,
  collect,
  needs,
  invest,
  grade,
  duration,
  roi,
  saldo,
  unit,
  status,
  hari,
  tanggal,
  kupon,
}) => {
  return (
    <div>
      <CardProjectPenawaran
        title={title}
        tempat={tempat}
        type={type}
        percent={percent}
        collect={collect}
        needs={needs}
        invest={invest}
        grade={grade}
        duration={duration}
        roi={roi}
        saldo={saldo}
        status={status}
        unit={unit}
        hari={hari}
        tanggal={tanggal}
        kupon={kupon}
      />
    </div>
  );
};

export default SectionCardPropertree;
