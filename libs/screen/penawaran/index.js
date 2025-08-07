import LayoutHome from 'libs/layouts/LayoutHome'
import React from 'react'
import SectionBanner from './SectionBannerPenawaran'
import SectionListPenawaran from './SectionListPenawaran'

export default function PenawaranPage() {
  return (
   <LayoutHome>
    <SectionBanner/>
    <SectionListPenawaran/>
   </LayoutHome>
  )
}
