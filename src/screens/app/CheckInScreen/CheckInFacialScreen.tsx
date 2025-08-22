import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Platform } from 'react-native';
import { Camera, useCameraPermission, useCameraDevice, runAsync, useFrameProcessor } from 'react-native-vision-camera';
import { useFaceDetector, Face, FaceDetectionOptions } from 'react-native-vision-camera-face-detector';
import { Worklets } from 'react-native-worklets-core';
import * as ProgressCircular from 'react-native-progress';
import KeepAwake from 'react-native-keep-awake';
import { Avatar, Box, Text, Center, Icon, Progress, ProgressFilledTrack } from '@/shared/components';
import { ButtonForm } from '@/shared/forms';
import { useThemeContext } from '@/shared/contexts';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { ScanFace } from 'lucide-react-native';

const TIMING_CONFIG = {
  duration: 500,
};

export function CheckInFacialScreen() {
  const { hasPermission, requestPermission } = useCameraPermission();
  const [faceParams, setFaceParams] = useState<Face>();
  const [textExecuting, setTextExecuting] = useState<String>();
  const [inTesting, setInTesting] = useState<boolean>(false);
  const [inSending, setInSending] = useState<boolean>(false);
  const [stageFacial, setStageFacial] = useState<number>(0);
  const [progressBar, setProgressBar] = useState<number>(0);
  const [counter, setCounter] = useState<number>(0);
  const [sizeOvaCamX, setSizeOvaCamX] = useState<number>(200);
  const [sizeOvaCamY, setSizeOvaCamY] = useState<number>(260);
  const { theme } = useThemeContext();

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  //const timerRef = useRef<NodeJS.Timeout | null>(null);
  //const progressRef = useRef<NodeJS.Timeout | null>(null);
  const cameraRef = useRef<Camera | null>(null);

  const animatedStyles = useAnimatedStyle(() => {
    return {
      width: withTiming(sizeOvaCamX, TIMING_CONFIG),
      height: withTiming(sizeOvaCamY, TIMING_CONFIG),
    };
  });

  const positionsFace = {
    heightInitialMin: 340,
    heightInitialMax: 440,
    WidthInitialMin: 340,
    WidthInitialMax: 440,
    PositionXMin: 10,
    PositionXMax: 150,
    PositionYMin: 90,
    PositionYMax: 250,
  };

  useEffect(() => {
    const testPositions = async () => {
      if (faceParams !== undefined && stageFacial >= 0) {
        switch (stageFacial) {
          case 0:
            if (faceParams !== undefined) {
              if (Number(faceParams?.bounds.height) <= positionsFace.heightInitialMax && Number(faceParams?.bounds.width) <= positionsFace.WidthInitialMax) {
                if (Number(faceParams?.bounds.height) >= positionsFace.heightInitialMin && Number(faceParams?.bounds.width) >= positionsFace.WidthInitialMin) {
                  if (
                    Number(faceParams?.bounds.x) < positionsFace.PositionXMin ||
                    Number(faceParams?.bounds.y) < positionsFace.PositionYMin ||
                    Number(faceParams?.bounds.x) > positionsFace.PositionXMax ||
                    Number(faceParams?.bounds.y) > positionsFace.PositionYMax
                  ) {
                    setTextExecuting('Centralize o rosto');
                    setInTesting(false);
                  } else {
                    setTextExecuting('Aguarde um momento nesta posição');
                    setInTesting(true);
                  }
                } else {
                  setInTesting(false);
                  setTextExecuting('Aproxime um pouco o rosto da câmera');
                }
              } else {
                setInTesting(false);
                setTextExecuting('Afaste um pouco o rosto da câmera');
              }
            } else {
              setTextExecuting('Posicione o rosto centralizado no espaço abaixo');
              setInTesting(false);
            }
            break;
          case 1:
            setTextExecuting('Próximo estágio iniciado dcasdfasdas!');

            if (faceParams !== undefined) {
              if (Number(faceParams?.bounds.height) < 420 && Number(faceParams?.bounds.width) < 420) {
                if (Number(faceParams?.bounds.height) > 350 && Number(faceParams?.bounds.width) > 350) {
                  setTextExecuting('Aguarde um momento nesta posição');
                  setInTesting(true);
                } else {
                  setInTesting(false);
                  setTextExecuting('Aproxime um pouco o rosto da câmera');
                }
              } else {
                setInTesting(false);
                setTextExecuting('Afaste um pouco o rosto da câmera');
              }
            } else {
              setTextExecuting('Posicione o rosto centralizado no espaço abaixo');
              setInTesting(false);
            }
            break;
        }
      } else {
        setTextExecuting('Posicione o rosto centralizado no espaço abaixo');
        setInTesting(false);
        setStageFacial(0);
        setSizeOvaCamX(200);
        setSizeOvaCamY(260);
      }
    };
    testPositions();
  }, [
    faceParams,
    positionsFace.PositionXMax,
    positionsFace.PositionXMin,
    positionsFace.PositionYMax,
    positionsFace.PositionYMin,
    positionsFace.WidthInitialMax,
    positionsFace.WidthInitialMin,
    positionsFace.heightInitialMax,
    positionsFace.heightInitialMin,
    stageFacial,
  ]);

  /*useEffect(() => {
    if(stageFacial === 3){
      setInSending(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCounter(0);
      if (progressRef.current) {
        clearInterval(progressRef.current);
        progressRef.current = null;
      }
    }
  }, [stageFacial]);*/

  useEffect(() => {
    // Se a posição estiver correta, inicia o contador
    if (inTesting) {
      if (timerRef.current === null) {
        timerRef.current = setInterval(() => {
          setCounter(prevCounter => prevCounter + 1);
        }, 1000);
        progressRef.current = setInterval(() => {
          setProgressBar(prev => prev + 1);
        }, 90);
      }
    } else {
      // Se a posição estiver incorreta, zera o contador e limpa o timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCounter(0);
      if (progressRef.current) {
        clearInterval(progressRef.current);
        progressRef.current = null;
      }
      setProgressBar(stageFacial === 0 ? 0 : 50);
    }
  }, [inTesting, stageFacial]);

  useEffect(() => {
    // Se o contador chegar a 4 segundos, avança para a próxima etapa
    if (counter === 3) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setSizeOvaCamX(prevSize => (prevSize === 200 ? 240 : 200));
      setSizeOvaCamY(prevSize => (prevSize === 260 ? 312 : 260));

      setStageFacial(prev => prev + 1);
    }
    if (counter === 6) {
      setInSending(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCounter(0);
      if (progressRef.current) {
        clearInterval(progressRef.current);
        progressRef.current = null;
      }
      validImage();
    }
  }, [counter]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (progressRef.current) {
        clearInterval(progressRef.current);
        progressRef.current = null;
      }
    };
  }, []);

  const faceDetectionOptions = useRef<FaceDetectionOptions>({
    windowWidth: 5,
    windowHeight: 5,
    classificationMode: 'all',
    landmarkMode: 'all',
  }).current;

  const device = useCameraDevice('front');

  const validImage = async () => {
    /* if (cameraRef.current) {
      try {
        // Captura a foto
        const photo = await cameraRef.current.takePhoto();

        console.log('Foto capturada com sucesso:', photo);
        // Aqui você pode salvar a foto ou processá-la conforme necessário
        // Exemplo: enviar a foto para um servidor ou exibir no aplicativo
        // photo.uri contém o caminho do arquivo da imagem capturada
      } catch (error) {
        console.error('Erro ao capturar foto:', error);
      }
    }*/
  };

  const { detectFaces, stopListeners } = useFaceDetector(faceDetectionOptions);

  useEffect(() => {
    // 2. Ativa o bloqueio de tela quando o componente é montado
    KeepAwake.activate();
    //Orientation.lockToPortrait();
    setTextExecuting('Posicione o rosto centralinzado no espaço abaixo');
    // 3. Retorna uma função de limpeza para desativar quando o componente for desmontado
    return () => {
      KeepAwake.deactivate();
      //Orientation.unlockAllOrientations();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (Platform.OS !== 'android') {
        return;
      }
      // you must call `stopListeners` if:
      // - camera view is unmouted
      // - current view is unmounted
      stopListeners();
    };
  }, [stopListeners]);

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      console.log({ status });
    })();
  }, [device]);

  const handleDetectedFaces = Worklets.createRunOnJS((faces: Face[]) => {
    if (faces.length <= 0) {
      setFaceParams(undefined);
      return;
    }
    if (faces[0]) {
      if (faces[0].yawAngle > -15 && faces[0].yawAngle < 15) {
        setFaceParams(faces[0]);
        console.log('faces detected', faces);
      }
    } else {
      setFaceParams(undefined);
    }
  });

  const frameProcessor = useFrameProcessor(
    frame => {
      'worklet';
      runAsync(frame, () => {
        'worklet';
        const faces = detectFaces(frame);
        // ... chain some asynchronous frame processor
        // ... do something asynchronously with frame
        handleDetectedFaces(faces);
      });
      // ... chain frame processors
      // ... do something with frame
    },
    [handleDetectedFaces],
  );

  // Se a permissão foi concedida, mas nenhum dispositivo de câmera foi encontrado
  if (device == null) {
    return false;
  }

  const styles = StyleSheet.create({
    title: {
      color: theme.colors.primary,
      fontSize: 20,
    },
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
    camera: {
      flex: 1,
      //left: 20,
      //width: 100,
      //height: 250,
    },
    ovalView: {
      width: sizeOvaCamX,
      height: sizeOvaCamY,
      borderRadius: '50%',
      borderWidth: 3,
      borderColor: 'gray',
      overflow: 'hidden',
    },
    circleSnail: {
      transform: [{ scaleY: 1.3 }],
    },

    textColorPrimary: {
      color: theme.colors.primary,
    },
    background: {
      backgroundColor: theme.colors.background,
    },
    paper: {
      backgroundColor: theme.colors.paper,
    },
    textPrimary: {
      color: theme.colors.textPrimary,
    },
    textSecondary: {
      color: theme.colors.textSecondary,
    },
  });

  return (
    <Center className="flex-1 w-full h-full" style={styles.background}>
      <Box className="pt-1 placeholder:rounded-2xl h-full w-full shadow-lg">
        {!hasPermission ? (
          <Box className="h-[120px] w-full justify-start items-center px-5">
            <Text style={styles.title} className="font-bolder text-lg text-center">
              Precisamos da sua permissão para usar a câmera
            </Text>
            <ButtonForm title="" Text="Solicitar Permissão" Color="info" onPress={requestPermission} />
          </Box>
        ) : (
          <Box>
            <Box className="flex-row px-6 py-2">
              <Avatar className="mr-4" style={{ backgroundColor: theme.colors.success }}>
                <Icon as={ScanFace} size="xl" color="#FEFEFE" />
              </Avatar>
              <Box className="w-full flex-1">
                <Text className="mb-1 text-lg pr-2">{textExecuting}</Text>
              </Box>
            </Box>
            {!inSending ? (
              <Box>
                <Box className="max-h-[320px] max-h w-full justify-center items-center">
                  <Animated.View style={[styles.ovalView, animatedStyles]}>
                    <Camera
                      ref={cameraRef}
                      style={styles.camera}
                      isActive={true}
                      device={device}
                      photo={true}
                      frameProcessor={frameProcessor}
                      //resizeMode="contain"
                    />
                  </Animated.View>
                  {inTesting && (
                    <Box style={styles.circleSnail} className="absolute">
                      <ProgressCircular.CircleSnail color={theme.colors.success} size={sizeOvaCamX} thickness={4} spinDuration={1000} />
                    </Box>
                  )}
                </Box>
                <Box className="h-[50px] w-full justify-center items-center">
                  <Box className="w-[200px]">
                    <Progress value={progressBar} size="md" orientation="horizontal">
                      <ProgressFilledTrack className="bg-lime-500" />
                    </Progress>
                  </Box>
                </Box>
              </Box>
            ) : (
              <Box className="w-full h-[400px] justify-center items-center">
                <ProgressCircular.CircleSnail color={theme.colors.primary} size={70} thickness={3} spinDuration={1000} />
                <Text className="mt-6 text-center text-2xl" style={styles.textPrimary}>
                  Validando informações
                </Text>
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Center>
  );
}
/*
            <Box>
              <VStack>
                <Box>
                  <Text>
                    leftEyeOpenProbability {faceParams?.leftEyeOpenProbability}
                  </Text>
                  <Text>
                    pitchAngle {faceParams?.pitchAngle}
                  </Text>
                  <Text>
                    rightEyeOpenProbability {faceParams?.rightEyeOpenProbability}
                  </Text>
                  <Text>
                    rollAngle {faceParams?.rollAngle}
                  </Text>
                  <Text>
                    smilingProbability {faceParams?.smilingProbability}
                  </Text>
                  <Text>
                    yawAngle {faceParams?.yawAngle}
                  </Text>
                </Box>
              </VStack>
              <VStack>
                <Text>Bound</Text>
                <Box>
                  <Text>
                    height {faceParams?.bounds.height}
                  </Text>
                  <Text>
                    width {faceParams?.bounds.width}
                  </Text>
                </Box>

                <Box>
                  <Text>
                    X {faceParams?.bounds.x}
                  </Text>
                  <Text>
                    Y {faceParams?.bounds.y}
                  </Text>
                </Box>
              </VStack>
            </Box>
            */
/*

 <ImageBackground source={require('@/shared/assets/images/noimage.png')} />

<View style={styles.container}>
          <CameraView style={styles.camera} facing={facing}>
          <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
          </TouchableOpacity>
          </View>
          </CameraView>
          </View>

          <View style={styles.oval}>

*/
