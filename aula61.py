# Exercicio CPF 

"""
Calculo do primeiro dígito do CPF
CPF: 746.824.890-70
Colete a soma dos 9 primeiros dígitos do CPF
multiplicando cada um dos valores por uma
contagem regressiva começando de 10
Ex.:  746.824.890-70 (746824890)
   10  9  8  7  6  5  4  3  2
*  7   4  6  8  2  4  8  9  0
   70  36 48 56 12 20 32 27 0
Somar todos os resultados: 
70+36+48+56+12+20+32+27+0 = 301
Multiplicar o resultado anterior por 10
301 * 10 = 3010
Obter o resto da divisão da conta anterior por 11
3010 % 11 = 7
Se o resultado anterior for maior que 9:
    resultado é 0
contrário disso:
    resultado é o valor da conta
O primeiro dígito do CPF é 7
"""


cpf = input('Insira o CPF ')
num_cpf = ''

for str_cpf in cpf:
    try:
        erro = int(str_cpf)
        num_cpf += str_cpf
    except:
        continue

cpf9 = num_cpf[:9]
multip = 10
soma = 0 

for digito in cpf9:
    digito_int = int(digito)
    multiplicacao = multip * digito_int
    soma += multiplicacao 
    multip -= 1

resto_conta = (soma * 10) % 11
primeiro_digito = 0 if resto_conta > 9 else resto_conta
print(f'O primeiro digito do CPF é {primeiro_digito}')

# Resolucao dele

'''
cpf = '12312312390'
nove_digitos = cpf[:9]
ontador_regressivo_1 = 10

resultado_digito_1 = 0

for digit_1 in nove_digitos:
    resultado_digito_1 += int(digito_1) * contador_regressivo_1
    contador_regressivo_1 -= 1
digito_1 = (resultado_digito_1 * 10) % 11
digito_1 = digito_1 if digito_1 <= 9 else 0

print(f'O primeiro digito do CPF é {digito_1}')

'''
