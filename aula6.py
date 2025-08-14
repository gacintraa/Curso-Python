# Conversao de tipos
# type convertion, typecasting, coercion
# ato de converter um tipo em outro
print(1+1) # somou dois int
print('a'+'b') # concatenou duas strings

# isso se chama polimorfismo (tipagem dinamica)
# print('1' + 1)  So soma dois tipos iguais nessa caso da erro
# int, str, float e bool
# sao tipos imutavais e primitivos 
# tipagem fraca geralmente converte um valor pra somar (o que e ruim)
print('1', type('1'))
print(int('1'), type(int('1')))
print(int('1') + 1)
print(float('1') + 1) #a soma de um float com um int sempre da float 
print(type(float('1') + 1))
print(bool(' '))
print(str(11)+'b')
