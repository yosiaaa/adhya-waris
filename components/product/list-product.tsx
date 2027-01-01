import Container from "../layout/container";
import ControlBar from "./control-bar";
import ListingProduct from "./listing-product";
import SidebarFilter from "./sidebar-filter";

export default function ListProduct() {
  return (
    <Container>
      <div className="flex justify-between w-full gap-4.5">
        <SidebarFilter />
        <div className="flex flex-col w-full gap-5">
          <ControlBar />
          <ListingProduct />
        </div>
      </div>
    </Container>
  );
}
