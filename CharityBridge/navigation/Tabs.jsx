// import HomeScreen from '../screens/HomeScreen';
// import SavedScreen from '../screens/SavedScreen';
// import BookingsScreen from '../screens/BookingsScreen';
// import MyAccount from '../screens/MyAccount';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const Tab = createBottomTabNavigator();

// const Tabs = () => {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarIcon: ({ focused, color, size }) => {
//           let iconName;

//           if (route.name === 'Home') {
//             iconName = focused ? 'home' : 'home-outline';
//           } else if (route.name === 'Saved') {
//             iconName = focused ? 'heart' : 'heart-outline';
//           } else if (route.name === 'Booking') {
//             iconName = focused ? 'calendar' : 'calendar-outline';
//           } else if (route.name === 'MyAccount') {
//             iconName = focused ? 'person' : 'person-outline';
//           }

//           return <Ionicons name={iconName} size={size} color={color} />;
//         },
//         tabBarActiveTintColor: '#007BFF',
//         tabBarInactiveTintColor: 'gray',
//       })}
//     >
     
//     <Tab.Screen name="Home" component={HomeScreen} />
//     <Tab.Screen name="Impact" component={ImpactInfoScreen} />
//     <Tab.Screen name="DonInside" component={DonationInsideScreen} />
//     <Tab.Screen name="Donation" component={DonationScreen} />
//     </Tab.Navigator>
//   );
// };

// export default Tabs;
