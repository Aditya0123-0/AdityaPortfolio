import { Link } from "react-router-dom";
import { Badge, Button, Container, SectionTitle } from "../components/ui";
import { Seo } from "../components/seo/Seo";

export function ErrorPage() {
  return (
    <>
      <Seo title="Something went wrong" description="An error occurred while loading the page." noIndex />
      <section>
        <Container className="py-20 text-center">
          <Badge>Oops</Badge>
          <SectionTitle title="Something went wrong" description="Please try again or return to the homepage." align="center" />
          <div className="mt-8">
            <Button as="link" href="/" variant="primary">
              Go back home
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
