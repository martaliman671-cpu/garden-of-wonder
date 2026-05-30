interface InfoTileProps {
  title: string;
  value: string | React.ReactNode;
  icon?: React.ReactNode;
}

export function InfoTile({ title, value, icon }: InfoTileProps) {
  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-sage-50 border border-sage-100">
      {icon && <div className="flex-shrink-0 text-forest-600">{icon}</div>}
      <div>
        <dt className="text-sm font-medium text-sage-600">{title}</dt>
        <dd className="mt-1 text-sage-900 font-semibold">{value}</dd>
      </div>
    </div>
  );
}
