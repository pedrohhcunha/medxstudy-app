import { Helmet, HelmetData } from 'react-helmet-async';

type HeadProps = {
  title?: React.ReactNode;
  description?: string;
};

const helmetData = new HelmetData({});

export const Head = ({ title = '', description = '' }: HeadProps = {}) => {
  return (
    <Helmet
      helmetData={helmetData}
      title={title ? `${title} | MedX Study` : undefined}
      defaultTitle='MedX Study'
    >
      <meta name='description' content={description} />
    </Helmet>
  );
};
