import { Container, Typography } from "@mui/material";
import Link from "next/link";
import Layout from "../Components/Layout";

const NotFound = () => {
  return (
    <Layout title="Page Not Found" path="/404" noindex>
      <Container
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Typography
          variant="h1"
          className="bg"
          sx={{ fontSize: "clamp(160px, 30vw, 450px) !important" }}
        >
          404
        </Typography>
        <Typography
          variant="body1"
          className="GrayColor SpaceFont"
          sx={{ fontWeight: 400 }}
        >
          The page you are looking for is not available
        </Typography>
        <Link href="/">
          <a className="SpaceFont" style={{ marginTop: 24 }}>
            ← Back to home
          </a>
        </Link>
      </Container>
    </Layout>
  );
};
export default NotFound;
