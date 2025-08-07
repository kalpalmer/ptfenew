import { withRouter } from "next/router";
import React from "react";
import dynamic from "next/dynamic";
import { Buttons } from "../buttons";
import LayoutHome from "libs/layouts/LayoutHome";
import { sendReactLog } from "libs/helpers/errors/sendLog";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = { hasError: false };

    this.handleRouteChange = this.handleRouteChange.bind(this);
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidMount() {
    const { router } = this.props;
    router.events.on("routeChangeStart", this.handleRouteChange);
  }

  componentWillUnmount() {
    const { router } = this.props;
    router.events.off("routeChangeStart", this.handleRouteChange);
  }

  handleRouteChange() {
    this.setState({ hasError: false });
  }

  async componentDidCatch(error, errorInfo) {
    const { router } = this.props;

    // You can use your own error logging service here
    await sendReactLog({ error, errorInfo, path: router.pathname });
  }

  render() {
    const { children, router } = this.props;
    const { hasError } = this.state;

    // Check if the error is thrown
    if (hasError) {
      // You can render any custom fallback UI
      return (
        <LayoutHome
          title="Oopss, Sedang terjadi masalah..."
          description="Oops, there is an error!"
        >
          <div className="flex flex-col gap-4 justify-center items-center my-32">
            <h1 className="text-3xl text-center text-redsy-1">
              Oopss, Sedang terjadi masalah...
            </h1>
            <Buttons
              title="Menuju beranda"
              color="primary"
              onClick={() => {
                this.setState({ hasError: false });
                router.push("/");
              }}
            />
          </div>
        </LayoutHome>
      );
    }

    return children;
  }
}

export default dynamic(() => Promise.resolve(withRouter(ErrorBoundary)), { ssr: false });
