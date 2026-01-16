interface Props {
  title: string;
  links: string[];
}

const FooterColumn = ({ title, links }: Props) => {
  return (
    <div>
      <h4 className="mb-5 text-sm font-semibold text-white">
        {title}
      </h4>

      <ul className="space-y-3 text-sm">
        {links.map((link) => (
          <li key={link} className="hover:text-white transition">
            {link}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;
