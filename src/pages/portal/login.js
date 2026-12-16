export default function PortalLoginRedirect() {
  return null;
}

export function getServerSideProps() {
  return {
    redirect: {
      destination: "/portal/signin",
      permanent: false,
    },
  };
}
