import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Inline from './Inline';
import Internal from './Internal';
import Class from './Class';
import Money from './Money';
import Lifecycle from './Lifecycle';
import Onchange from './Onchange';
function MyReactTab(){
    return(
  <Tabs>
    <TabList>
      <Tab>Inline</Tab>
      <Tab>Internal</Tab>
      <Tab>Class</Tab>
      <Tab>Money</Tab>
      <Tab>Lifecycle</Tab>
      <Tab>Onchange</Tab>
      
    </TabList>
    <TabPanel>
      <Inline></Inline>
    </TabPanel>
    <TabPanel>
        <Internal></Internal>
      <h2>Any content 2</h2>
    </TabPanel>
    <TabPanel><Class></Class></TabPanel>
    <TabPanel><Money></Money></TabPanel>
    <TabPanel><Lifecycle></Lifecycle></TabPanel>
    <TabPanel>
      <Onchange></Onchange>
    </TabPanel>
    
  </Tabs>
);
}
export default MyReactTab;