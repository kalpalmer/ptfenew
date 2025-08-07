import CardFlip from "@/libs/components/card/CardFlip";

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
      <CardFlip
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
