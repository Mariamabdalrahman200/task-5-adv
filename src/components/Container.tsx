import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
}

const Container = ({ children }: ContainerProps) => {
  return (
    <div className=" mx-auto py-50 md:py-60 px-32 lg:px-112">
      {children}
    </div>
  );
};

export default Container;