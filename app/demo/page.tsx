import Workspace from "../../components/workspace";
import { Header } from "../../components/header";
export default function Demo() {
  return (
    <>
      <Header>
        <nav aria-label="Account">
          <a href="/sign-in">Sign in</a>
          <a className="nav-cta" href="/sign-up">
            Sign up ↗
          </a>
        </nav>
      </Header>
      <Workspace mode="Public demo" />
    </>
  );
}
