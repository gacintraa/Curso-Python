# Imprecisao de ponto flutuante
# Double precision format
# Maneira q as linguagens armazenam o valor de ponto flutuante
import decimal 

numero_1 = 0.1
numero_2 = 0.7
numero_3 = numero_1 + numero_2
print(numero_3)
print(f'{numero_3:.2f}') # o resultado de uma f-string é uma string 
print(round(numero_3, 2)) # arredonda o numero para o tanto de casas decimais especificadas. O formado é o mesmo do numero

numero_4 = decimal.Decimal('0.1') # o erro ta no tipo de dado float, 
numero_5 = decimal.Decimal('0.7')
numero_6 = numero_4 + numero_5
print(numero_6)
print(f'{numero_6:.2f}')
print(round(numero_6, 2))
