import CompanyInfo from "./CompanyInfo";
import FooterColumn from "./FooterColumn";
import FooterGroupedColumn from "./FooterGroupedColumn";

const Footer = () => {
  return (
    <footer className="bg-[#242424] text-gray-300 text-left">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div    className="
            grid gap-12
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]
          "
        >

          {/* Company Info (Wide Column) */}
          <CompanyInfo />

          {/* Company Links */}
          <FooterColumn
            title="Company"
            links={[
              "About Us",
              "Infrastructure",
              "Quality Assurance",
              "Team",
              "Contact us",
            ]}
          />

          {/* Products */}
          <FooterGroupedColumn
            title="Products"
            groups={[
              {
                group: "Group 1",
                items: [
                  "Mini Vertical Band Sealing Machine",
                  "Horizontal Band Sealer - Stainless",
                ],
              },
              {
                group: "Group 2",
                items: [
                  "Mini Vertical Band Sealing Machine",
                  "Horizontal Band Sealer - Stainless",
                ],
              },
            ]}
          />

          {/* Group 1 */}
          <FooterGroupedColumn
            title="Group 1"
            groups={[
              {
                group: "Group 1",
                items: [
                  "Mini Vertical Band Sealing Machine",
                  "Horizontal Band Sealer - Stainless",
                ],
              },
              {
                group: "Group 2",
                items: [
                  "Mini Vertical Band Sealing Machine",
                  "Horizontal Band Sealer - Stainless",
                ],
              },
            ]}
          />
          <FooterGroupedColumn
            title="Group 2"
            groups={[
              {
                group: "Group 1",
                items: [
                  "Mini Vertical Band Sealing Machine",
                  "Horizontal Band Sealer - Stainless",
                ],
              },
              {
                group: "Group 2",
                items: [
                  "Mini Vertical Band Sealing Machine",
                  "Horizontal Band Sealer - Stainless",
                ],
              },
            ]}
          />

        </div>
      </div>
    </footer>
  );
};

export default Footer;
