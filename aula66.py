"""
Argumentos nomeados e nao nomeados em funoes 
Argumento nomeado tem nome ocom sinal de igual
Argumento nao nomeado recebe apenas o argumento (valor)
"""
def soma(x, y, z):
    # Definicao
    print(f'{x=} y={y} {z=}', '|', 'x + y + z = ', x + y + z)


# print(soma) # Isso so traz como a funcao esta salva no python
# print(soma(1, 2)) # Isso retorna none, pq a funcao sempre retorna none

soma(1, 2, 3) # Argumentos nao nomeados ou posicionais
soma(2, 1, 3) # A ordem faz diferenca, portanto se quiser atribuir ao valor certo, podemos usar:
soma(y=2, z=3, x=1)
soma(1, 2, z=5) # Caso use um argumento nomeado os proximos argumentos tb deverao ser nomeados
# soma(1, y=2, z) # Erro
soma(1, y=2, z=5)
 