import { Link } from "react-router-dom";
import { Badge, Button, Container, SectionTitle } from "../components/ui";
import { Seo } from "../components/seo/Seo";

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found" description="The page you are looking for does not exist." noIndex />
      <section>
        <Container className="py-20 text-center">
          <Badge>404</Badge>
          <SectionTitle title="Page not found" description="Sorry, the page you requested could not be found." align="center" />
          <div className="mt-8">
            <Button as="link" href="/" variant="primary">
              Return home
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
