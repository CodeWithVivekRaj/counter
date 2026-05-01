import { useMemo } from 'react';
import { Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { useLiquidAnimation } from './useLiquidAnimation';

type Props = {
  count: number;
  maxCount: number;
};

export function LiquidBall({ count, maxCount }: Props) {
  const theme            = useTheme();
  const { width, height } = useWindowDimensions();
  const circleSize       = useMemo(
    () => Math.min(width * 0.48, height * 0.18, 220),
    [width, height]
  );
  const blobSize = circleSize * 1.2;
  const { circleStyle, blobStyle, countStyle } = useLiquidAnimation(count, circleSize, maxCount);

  return (
    <View style={{ alignSelf: 'center' }}>
      <Animated.View style={[{
        width:        circleSize,
        height:       circleSize,
        borderRadius: circleSize / 2,
        overflow:     'hidden',
        alignSelf:    'center',
      }, circleStyle]}>

        <Animated.View style={[{
          position:                'absolute',
          width:                   blobSize,
          height:                  blobSize,
          top:                     (circleSize - blobSize) / 2,
          left:                    (circleSize - blobSize) / 2,
          backgroundColor:         theme.BG,
          borderTopLeftRadius:     blobSize * 0.42,
          borderTopRightRadius:    blobSize * 0.28,
          borderBottomLeftRadius:  blobSize * 0.28,
          borderBottomRightRadius: blobSize * 0.42,
        }, blobStyle]} />

        <View style={{
          position:       'absolute',
          width:          circleSize,
          height:         circleSize,
          alignItems:     'center',
          justifyContent: 'center',
        }}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{
              color:         theme.TEXT_PRIMARY,
              fontSize:      circleSize * 0.09,
              letterSpacing: circleSize * 0.01,
              marginBottom:  circleSize * 0.04,
              fontWeight:    '600',
              width:         circleSize * 0.72,
              textAlign:     'center',
            }}
          >
            Count
          </Text>
          <Animated.Text
            style={[{ fontWeight: '200', letterSpacing: -1 }, countStyle]}
            accessibilityLabel={`Count: ${count}`}
          >
            {count}
          </Animated.Text>
        </View>

      </Animated.View>
    </View>
  );
}
