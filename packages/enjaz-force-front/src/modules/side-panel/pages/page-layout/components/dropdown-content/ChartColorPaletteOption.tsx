import { CHART_SETTINGS_PALETTE_COLOR_GROUP_COUNT } from '@/side-panel/pages/page-layout/constants/ChartSettingsPaletteColorGroupCount';
import { styled } from '@linaria/react';
import { ColorSample } from 'enjaz-force-ui/primitives/data-display';
import { useChartColors } from 'enjaz-force-ui/utilities';
import { Dropdown } from 'enjaz-force-ui/components/navigation';
import { themeCssVariables } from 'enjaz-force-ui/theme';
import { useLingui } from '@lingui/react/macro';

const StyledColorSamplesContainer = styled.div`
  align-items: center;
  display: flex;
  gap: ${themeCssVariables.spacing[0.5]};
`;

export const ChartColorPaletteOption = () => {
  const { t } = useLingui();
  const paletteColors = useChartColors({
    count: CHART_SETTINGS_PALETTE_COLOR_GROUP_COUNT,
  });

  const colorSamples = (
    <StyledColorSamplesContainer>
      {paletteColors.map(({ colorName, value }) => (
        <ColorSample key={colorName} colorName={colorName} color={value} />
      ))}
    </StyledColorSamplesContainer>
  );

  return (
    <Dropdown.OptionItem
      value="auto"
      description={colorSamples}
      descriptionPlacement="end"
    >{t`Default palette`}</Dropdown.OptionItem>
  );
};
