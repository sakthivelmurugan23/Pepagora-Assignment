interface Group {
  group: string;
  items: string[];
}

interface Props {
  title: string;
  groups: Group[];
}

const FooterGroupedColumn = ({ title, groups }: Props) => {
  return (
    <div>
      <h4 className="mb-5 text-sm font-semibold text-white">
        {title}
      </h4>

      <div className="space-y-6">
        {groups.map((g) => (
          <div key={g.group}>
            <p className="mb-2 text-xs font-semibold text-gray-400">
              {g.group}
            </p>
            <ul className="space-y-2 text-sm">
              {g.items.map((item) => (
                <li key={item} className="hover:text-white transition">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterGroupedColumn;
