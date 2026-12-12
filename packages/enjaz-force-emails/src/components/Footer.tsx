import { type I18n } from '@lingui/core';
import { Column, Container, Row } from 'react-email';
import { Link } from 'src/components/Link';
import { ShadowText } from 'src/components/ShadowText';

const footerContainerStyle = {
  marginTop: '12px',
};

type FooterProps = {
  i18n: I18n;
};

export const Footer = ({ i18n }: FooterProps) => {
  return (
    <Container style={footerContainerStyle}>
      <Row>
        <Column>
          <ShadowText>
            <Link
              href="https://enjaz-force.com/"
              value={i18n._('Website')}
              aria-label={i18n._("Visit ENJAZ FORCE's website")}
            />
          </ShadowText>
        </Column>
        <Column>
          <ShadowText>
            <Link
              href="https://github.com/enjaz-force/enjaz-force"
              value={i18n._('Github')}
              aria-label={i18n._("Visit ENJAZ FORCE's GitHub repository")}
            />
          </ShadowText>
        </Column>
        <Column>
          <ShadowText>
            <Link
              href="https://docs.enjaz-force.com/getting-started/introduction"
              value={i18n._('User guide')}
              aria-label={i18n._("Read ENJAZ FORCE's user guide")}
            />
          </ShadowText>
        </Column>
        <Column>
          <ShadowText>
            <Link
              href="https://docs.enjaz-force.com/"
              value={i18n._('Developers')}
              aria-label={i18n._("Visit ENJAZ FORCE's developer documentation")}
            />
          </ShadowText>
        </Column>
      </Row>
      <ShadowText>
        <>
          {i18n._('ENJAZ FORCE')}
          <br />
          {i18n._('San Francisco / Paris')}
        </>
      </ShadowText>
    </Container>
  );
};
