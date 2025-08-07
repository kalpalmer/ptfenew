import CardProjectFlip from "@/libs/components/card/CardProjectFlip";

const CardSection = ({
  title,
  locations,
  type,
  percent,
  collect,
  needs,
  invest,
  grade,
  duration,
  roi,
  saldo,
}) => {
  return (
    <div>
      <CardProjectFlip
        title={title}
        locations={locations}
        type={type}
        percent={percent}
        collect={collect}
        needs={needs}
        invest={invest}
        grade={grade}
        duration={duration}
        roi={roi}
        saldo={saldo}
      />
    </div>
  );
};

export default CardSection;
