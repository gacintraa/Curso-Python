"""
Constante = "Variaveis" q nao mudam
Muitas condicoes no mesmo if = ruim
"""

velocidade = 61 # velocidade atual do carro
local_caro = 100 # local em que o carro esta na estrada 

# utilizar letras maiusculas para coisas que nao vao mudar no codigo
RADAR_1 = 60 # vmax do radar 1 
LOCAL_1 = 100 # local do radar 1
RADAR_RANGE = 1 # distancia onde o radar pega 

# if velocidade > RADAR_1:
#     print('Passou da velocidade')
# else: 
#     print('Nao passou da velocidade')

# o \ permite dar o enter dando a entender que o codigo da linha continua

# if abs(local_caro-LOCAL_1) <= RADAR_RANGE:
#     print('Esta no primeiro radar e', end=' ')
#     if velocidade > RADAR_1:
#         print('passou da velocidade')
#     else: 
#         print('nao passou da velocidade')
# else:
#     print('Nao passou no radar')

vel_carro_passou_radar_1 = velocidade > RADAR_1
carro_passou_radar_1 = abs(local_caro-LOCAL_1) <= RADAR_RANGE
carro_multado_radar_1 = carro_passou_radar_1 and vel_carro_passou_radar_1

if carro_multado_radar_1:
    print('Passou da velocidade')

if carro_passou_radar_1:
    print('Carro passou radar 1')