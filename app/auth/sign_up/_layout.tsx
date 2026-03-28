import Pages_Layout_Wrapper from '@/layouts/Pages_Layout_Config';
import { Sign_Up_Screens_Navigation } from '@/routes_details/Auth_Screen_Routes';

export default () => {
  return (
    <Pages_Layout_Wrapper>
      <Sign_Up_Screens_Navigation />
    </Pages_Layout_Wrapper>
  );
};
