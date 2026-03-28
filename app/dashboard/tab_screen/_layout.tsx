import Custom_Tab_Bar from '@/components/layouts/Custom_Tab_Bar';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { queryClient } from '@/lib/queryClient';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function Tab_Layout() {
  // const { userData, operationsFees } = useContext(AppUserContext);

  return (
    <Global_Modal_Provider>
      <User_Layout_Config>
        <Tabs
          tabBar={(props) => <Custom_Tab_Bar {...props} />}
          screenOptions={{ tabBarActiveTintColor: 'blue', headerShown: false }}
        >
          <Tabs.Screen
            name="index"
            listeners={{
              tabPress: () => {
                queryClient.invalidateQueries({
                  queryKey: ['get_pending_payment_normal'],
                });

                queryClient.invalidateQueries({
                  queryKey: ['transaction_overview_history'],
                });
              },
            }}
            options={{
              title: 'Home',
              tabBarIcon: ({ color }) => (
                <FontAwesome size={28} name="home" color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name="History"
            options={{
              title: 'History',
              tabBarIcon: ({ color }) => (
                <FontAwesome size={28} name="cog" color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name="cards"
            options={{
              title: 'Cards',
              tabBarIcon: ({ color }) => (
                <FontAwesome size={28} name="cog" color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name="Profile"
            options={{
              title: 'Profile',
              tabBarIcon: ({ color }) => (
                <FontAwesome size={20} name="cog" color={color} />
              ),
            }}
          />
        </Tabs>
      </User_Layout_Config>
    </Global_Modal_Provider>
  );
}
